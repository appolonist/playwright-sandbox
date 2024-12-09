import { prepareRandomArticle } from '../../src/factories/article.factory';
import { prepareRandomComment } from '../../src/factories/comment.factory';
import { AddArticleModel } from '../../src/models/article.model';
import { ArticlePage } from '../../src/pages/article.page';
import { ArticlesPage } from '../../src/pages/articles.page';
import { CommentPage } from '../../src/pages/comment.page';
import { LoginPage } from '../../src/pages/login.page';
import { testUser1 } from '../../src/test-data/user.data';
import { AddArticleView } from '../../src/views/add-article.view';
import { AddCommentView } from '../../src/views/add-comment.view';
import { EditCommentView } from '../../src/views/edit-comment.view';
import { expect, test } from '@playwright/test';

test.describe('Create, verify and delete comment', () => {
  let loginPage: LoginPage;
  let commentPage: CommentPage;
  let articlesPage: ArticlesPage;
  let articlePage: ArticlePage;

  let addArticleView: AddArticleView;
  let addCommentView: AddCommentView;
  let editCommentView: EditCommentView;

  let articleData: AddArticleModel;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    commentPage = new CommentPage(page);
    articlePage = new ArticlePage(page);
    articlesPage = new ArticlesPage(page);

    addArticleView = new AddArticleView(page);
    addCommentView = new AddCommentView(page);
    editCommentView = new EditCommentView(page);

    articleData = prepareRandomArticle();

    await loginPage.goto();
    await loginPage.login(testUser1);
    await articlesPage.goto();
    await articlesPage.addArticleButtonLogged.click();
    await addArticleView.createArticle(articleData);
  });

  test('create new comment @GAD-R06-01', async () => {
    //Create new comment
    // Arrange
    const expectedAddCommentHeader = 'Add New Comment';
    const expectedCommentCreatedPopup = 'Comment was created';
    const expectedCommentUpdatedPopup = 'Comment was updated';
    const newCommentData = prepareRandomComment();
    // Act
    await articlePage.addCommentButton.click();
    await expect(addCommentView.addNewHeader).toHaveText(
      expectedAddCommentHeader,
    );
    await addCommentView.createComment(newCommentData);

    // Assert
    await expect(articlePage.alertPopup).toHaveText(
      expectedCommentCreatedPopup,
    );

    // Verify comment
    // Act
    const articleComment = articlePage.getArticleComment(newCommentData.body);

    await expect(articleComment.body).toHaveText(newCommentData.body);

    await articleComment.link.click();
    // Assert
    await expect(commentPage.commentBody).toHaveText(newCommentData.body);

    // Edit comment
    // Act
    const editCommentData = prepareRandomComment();
    await commentPage.editButton.click();
    await editCommentView.updateComment(editCommentData);
    await expect(commentPage.commentBody).toHaveText(editCommentData.body);
    await expect(commentPage.alertPopup).toHaveText(
      expectedCommentUpdatedPopup,
    );
    await commentPage.returnLink.click();
    const updatedArticleComment = articlePage.getArticleComment(
      editCommentData.body,
    );

    await expect(updatedArticleComment.body).toHaveText(editCommentData.body);
  });
});
