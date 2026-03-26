import { NextResponse } from 'next/server';
import * as cheerio from 'cheerio';

function convertArabicTime(timeStr: string) {
  const arabicToEnglish: Record<string, string> = {
    '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
    '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9'
  };
  
  let englishTime = timeStr.replace(/[٠-٩]/g, match => arabicToEnglish[match]);
  
  const match = englishTime.match(/(\d+):(\d+)\s*(ص|م)/);
  if (!match) return null;
  
  let hours = parseInt(match[1], 10);
  const minutes = match[2];
  const ampm = match[3];
  
  if (ampm === 'م' && hours !== 12) {
    hours += 12;
  } else if (ampm === 'ص' && hours === 12) {
    hours = 0;
  }
  
  return String(hours).padStart(2, '0') + ':' + minutes;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get('city');

  if (!city) {
    return NextResponse.json({ error: 'Missing city parameter' }, { status: 400 });
  }

  try {
    const url = 'https://timesprayer.com/prayer-times-in-' + city + '.html';
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch from timesprayer');
    }
    
    const html = await response.text();
    const $ = cheerio.load(html);
    const bodyText = $('body').text().replace(/\s+/g, ' ');

    const prayers = ['الفجْر', 'الشروق', 'الظُّهْر', 'العَصر', 'المَغرب', 'العِشاء'];
    const keys = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
    const result: Record<string, string> = {};

    prayers.forEach((prayer, index) => {
      const regex = new RegExp(prayer + ':\\s*([٠-٩]+:[٠-٩]+\\s*[صم])');
      const match = bodyText.match(regex);
      if (match) {
        const converted = convertArabicTime(match[1]);
        if (converted) {
          result[keys[index]] = converted;
        }
      }
    });

    // Verify we got all times
    if (Object.keys(result).length < 6) {
      return NextResponse.json({ error: 'Failed to parse all prayer times' }, { status: 500 });
    }

    return NextResponse.json({ timings: result });
  } catch (error) {
    console.error('Error fetching prayer times:', error);
    return NextResponse.json({ error: 'Failed to fetch prayer times' }, { status: 500 });
  }
}
