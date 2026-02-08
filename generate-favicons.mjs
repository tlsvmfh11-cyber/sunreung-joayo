import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.join(__dirname, 'public');
const svgPath = path.join(publicDir, 'favicon.svg');

// SVG 파일 읽기
const svgBuffer = fs.readFileSync(svgPath);

const sizes = [
  { size: 16, name: 'favicon-16x16.png' },
  { size: 32, name: 'favicon-32x32.png' },
  { size: 180, name: 'apple-touch-icon.png' },
  { size: 192, name: 'android-chrome-192x192.png' },
  { size: 512, name: 'android-chrome-512x512.png' }
];

async function generateFavicons() {
  console.log('🎨 파비콘 생성 시작\n');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  for (const { size, name } of sizes) {
    try {
      const outputPath = path.join(publicDir, name);

      await sharp(svgBuffer)
        .resize(size, size)
        .png()
        .toFile(outputPath);

      const stats = fs.statSync(outputPath);
      console.log(`✅ ${name} (${size}x${size}) - ${(stats.size / 1024).toFixed(2)} KB`);
    } catch (error) {
      console.error(`❌ ${name} 생성 실패: ${error.message}`);
    }
  }

  // favicon.ico 생성 (32x32 복사)
  try {
    const ico32Path = path.join(publicDir, 'favicon-32x32.png');
    const icoPath = path.join(publicDir, 'favicon.ico');

    // PNG를 ICO로 변환 (간단하게 32x32 PNG를 사용)
    await sharp(svgBuffer)
      .resize(32, 32)
      .png()
      .toFile(icoPath);

    console.log(`✅ favicon.ico (32x32) - ${(fs.statSync(icoPath).size / 1024).toFixed(2)} KB`);
  } catch (error) {
    console.error(`❌ favicon.ico 생성 실패: ${error.message}`);
  }

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('✅ 파비콘 생성 완료!');
  console.log('\n📋 생성된 파일:');
  console.log('   - favicon.svg (벡터)');
  console.log('   - favicon.ico (32x32)');
  console.log('   - favicon-16x16.png');
  console.log('   - favicon-32x32.png');
  console.log('   - apple-touch-icon.png (180x180)');
  console.log('   - android-chrome-192x192.png');
  console.log('   - android-chrome-512x512.png');
}

generateFavicons();
