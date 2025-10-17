// 파일 자동 포맷팅 헬퍼
import { execSync } from 'node:child_process';

/**
 * Prettier를 사용하여 파일 자동 포맷팅
 * @param {string} filePath - 포맷팅할 파일 경로
 * @param {boolean} silent - 출력 숨기기 (기본: false)
 */
export function formatFile(filePath, silent = false) {
  try {
    if (!silent) {
      console.log(`🎨 자동 포맷팅 중: ${filePath}...`);
    }
    
    execSync(`npx prettier --write "${filePath}"`, {
      stdio: silent ? 'ignore' : 'inherit',
      cwd: process.cwd(),
    });
    
    if (!silent) {
      console.log('✨ 포맷팅 완료!\n');
    }
    
    return true;
  } catch (err) {
    if (!silent) {
      console.warn('⚠️  포맷팅 실패 (Prettier 미설치?): npm install\n');
    }
    return false;
  }
}

/**
 * 여러 파일 포맷팅
 * @param {string[]} filePaths - 파일 경로 배열
 * @param {boolean} silent - 출력 숨기기
 */
export function formatFiles(filePaths, silent = false) {
  const results = filePaths.map((file) => ({
    file,
    success: formatFile(file, silent),
  }));

  if (!silent) {
    const success = results.filter((r) => r.success).length;
    const total = results.length;
    console.log(`📊 포맷팅 결과: ${success}/${total} 성공`);
  }

  return results;
}

