import { expect, test } from '@_src/ui/fixtures/merge.fixture';
import { LoginUserModel } from '@_src/ui/models/user.model';
import { testUser1 } from '@_src/ui/test-data/user.data';

test.describe('Verify login', () => {
  test('login with correct credentials @GAD-R02-01', async ({ loginPage }) => {
    // Arrange
    const expectedWelcomeTitle = 'Welcome';

    // Act
    const welcomePage = await loginPage.login(testUser1);
    await welcomePage.waitForLoadState();
    const title = await welcomePage.getTitle();

    // Assert
    expect(title).toContain(expectedWelcomeTitle);
  });

  test('reject login with incorrect password @GAD-R02-01', async ({
    loginPage,
    welcomePage,
  }) => {
    // Arrange
    const expectedLoginTitle = 'Login';

    const LoginUserModelData: LoginUserModel = {
      userEmail: testUser1.userEmail,
      userPassword: 'incorrectPassword',
    };

    // Act
    await loginPage.login(LoginUserModelData);

    await welcomePage.waitForLoadState();

    // Assert
    await expect
      .soft(loginPage.loginError)
      .toHaveText('Invalid username or password');
    const title = await welcomePage.getTitle();
    expect.soft(title).toContain(expectedLoginTitle);
  });
});
