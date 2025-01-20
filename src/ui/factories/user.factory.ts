import { RegisterUserModel } from '@_src/ui/models/user.model';
import { faker } from '@faker-js/faker/locale/en';

export function prepareRandomUser(): RegisterUserModel {
  const RegisterUserModelData: RegisterUserModel = {
    userFirstName: faker.person.firstName().replace(/[^A-Za-z]/g, ''),
    userLastName: faker.person.lastName().replace(/[^A-Za-z]/g, ''),
    userEmail: '',
    userPassword: faker.internet.password(),
  };

  RegisterUserModelData.userEmail = faker.internet.email({
    firstName: RegisterUserModelData.userFirstName,
    lastName: RegisterUserModelData.userLastName,
  });

  return RegisterUserModelData;
}
