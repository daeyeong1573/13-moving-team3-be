import { S3Client } from '@aws-sdk/client-s3';
import { ENV } from '../config/env';

/*=================================================
S3 Client
=================================================*/

/*
@ 인증 방식

- access key와 secret key를 코드에 직접 넣지 않습니다.
- IAM Role 이 없는 서버(OCI 등)에서는 AWS SDK가 AWS_ACCESS_KEY_ID,
  AWS_SECRET_ACCESS_KEY 환경변수를 자동으로 읽습니다.
- 로컬에서는 개발자가 설정한 AWS CLI profile을 자동으로 사용합니다.

@ 싱글톤

- 요청마다 새 연결 객체를 만들 필요가 없으므로 애플리케이션 전체에서
  하나의 S3Client를 재사용합니다.
*/
export const s3Client = new S3Client({
  region: ENV.AWS_REGION,
  // 비어 있으면 AWS S3, R2 처럼 S3 호환 저장소를 쓸 때만 지정한다
  endpoint: ENV.S3_ENDPOINT,
  // 기본값이면 presigned PUT URL 에 빈 본문의 체크섬이 박혀 업로드가 거부된다
  requestChecksumCalculation: 'WHEN_REQUIRED',
});
