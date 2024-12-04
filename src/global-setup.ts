// import dotenv from 'dotenv' throws an error. Replaced it by statement with star because dotenv lib isn't big, so it is safe solution.
import * as dotenv from 'dotenv';

async function globalSetup(): Promise<void> {
  dotenv.config({ override: true });
  //console.log('🎯    URL:', process.env.BASE_URL);
}

export default globalSetup;
