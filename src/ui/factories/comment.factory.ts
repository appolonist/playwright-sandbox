import { AddCommentModel } from '@_src/ui/models/comment.model';
import { faker } from '@faker-js/faker/locale/en';

export function prepareRandomComment(
  bodyParagraph: number = 5,
): AddCommentModel {
  const body = faker.lorem.paragraphs(bodyParagraph);
  const newComment: AddCommentModel = { body: body };
  return newComment;
}
