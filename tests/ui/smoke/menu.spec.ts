import { expect, test } from '@_src/ui/fixtures/merge.fixture';

test.describe('Verify menu main buttons', () => {
  test('comments button navigates to comments page @GAD_R01_03', async ({
    articlesPage,
  }) => {
    // Arrange
    const expectedCommentsTitle = 'Comments';

    // Act
    const commentsPage = await articlesPage.mainMenu.clickCommentsButton();
    await commentsPage.waitForLoadState();
    const title = await commentsPage.getTitle();

    // Assert
    expect(title).toContain(expectedCommentsTitle);
  });

  test('articles button navigates to articles page @GAD_R01_03', async ({
    commentsPage,
  }) => {
    // Arrange
    const expectedArticlesTitle = 'Articles';

    // Act
    const articlesPage = await commentsPage.mainMenu.clickArticlesButton();
    await articlesPage.waitForLoadState();
    const title = await articlesPage.getTitle();

    // Assert
    expect(title).toContain(expectedArticlesTitle);
  });
  test('home page button navigates to main page @GAD_R01_03', async ({
    articlesPage,
  }) => {
    // Arrange
    const expectedHomePageTitle = 'GAD';

    // Act
    const homePage = await articlesPage.mainMenu.clickHomePageLink();
    await homePage.waitForLoadState();
    const title = await homePage.getTitle();

    // Assert
    expect(title).toContain(expectedHomePageTitle);
  });
});
