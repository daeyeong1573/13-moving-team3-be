import { chatRepository } from '../../src/modules/chat/chatRepository';
import { createImageUploadSchema } from '../../src/modules/chat/chatSchema';

jest.mock('../../src/lib/prisma', () => ({ prisma: {} }));

// 서명은 로컬 계산이라 네트워크 없이 확인할 수 있다
process.env.AWS_ACCESS_KEY_ID = 'test';
process.env.AWS_SECRET_ACCESS_KEY = 'test';

describe('채팅 이미지 업로드 URL', () => {
  test('크기와 타입을 서명에 넣고, 빈 본문 체크섬은 넣지 않는다', async () => {
    const { uploadUrl } = await chatRepository.createImageUploadUrl({
      estimateId: 'estimate-1',
      fileName: 'photo.PNG',
      fileSize: 1024,
    });
    const query = new URL(uploadUrl).searchParams;

    expect(query.get('X-Amz-SignedHeaders')).toBe(
      'content-length;content-type;host'
    );
    expect(uploadUrl).not.toContain('checksum');
  });

  test('4MB 를 넘으면 거절한다', () => {
    const input = { fileName: 'a.png', fileSize: 4 * 1024 * 1024 + 1 };
    expect(createImageUploadSchema.safeParse(input).success).toBe(false);
  });
});
