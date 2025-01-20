import { RegisterUserModel } from '@_src/ui/models/user.model';
import { BasePage } from '@_src/ui/pages/base.page';
import { LoginPage } from '@_src/ui/pages/login.page';
import { Locator, Page } from '@playwright/test';

export class RegisterPage extends BasePage {
  url = '/register.html';
  userFirstNameInput: Locator;
  userLastNameInput: Locator;
  userEmailInput: Locator;
  userPasswordInput: Locator;
  registerButton: Locator;

  alertPopup: Locator;
  emailErrorText: Locator;

  constructor(page: Page) {
    super(page);

    this.userFirstNameInput = this.page.getByTestId('firstname-input');
    this.userLastNameInput = this.page.getByTestId('lastname-input');
    this.userEmailInput = this.page.getByTestId('email-input');
    this.userPasswordInput = this.page.getByTestId('password-input');
    this.registerButton = this.page.getByTestId('register-button');
    this.emailErrorText = this.page.locator('#octavalidate_email');

    this.alertPopup = this.page.getByTestId('alert-popup');
  }

  async register(RegisterUserModelData: RegisterUserModel): Promise<LoginPage> {
    await this.userFirstNameInput.fill(RegisterUserModelData.userFirstName);
    await this.userLastNameInput.fill(RegisterUserModelData.userLastName);
    await this.userEmailInput.fill(RegisterUserModelData.userEmail);
    await this.userPasswordInput.fill(RegisterUserModelData.userPassword);
    await this.registerButton.click();

    return new LoginPage(this.page);
  }
}
