import { AddArticleModel } from '@_src/ui/models/article.model';
import { faker } from '@faker-js/faker/locale/en';

export function prepareRandomArticle(
  titleLength?: number,
  bodyParagraphs: number = 5,
): AddArticleModel {
  // const title = faker.lorem.sentence();
  const title: string = titleLength
    ? faker.string.alpha(titleLength)
    : faker.lorem.sentence();
  const body = faker.lorem.paragraphs(bodyParagraphs);

  const newArticle: AddArticleModel = { title: title, body: body };

  return newArticle;
}
