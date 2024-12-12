import { AddCommentModel } from '@_src/models/comment.model';
import { faker } from '@faker-js/faker/locale/en';

export function prepareRandomComment(
  bodyParagraphs: number = 5,
): AddCommentModel {
  const body = faker.lorem.paragraphs(bodyParagraphs);
  const newComment: AddCommentModel = { body: body };
  return newComment;
}
