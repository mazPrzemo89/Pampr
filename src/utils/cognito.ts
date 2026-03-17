import {
  CognitoIdentityProviderClient,
  paginateListUserPools,
} from "@aws-sdk/client-cognito-identity-provider";

export const client = new CognitoIdentityProviderClient({
  region: process.env.COGNITO_REGION || "eu-west-2",
});

export const helloCognito = async () => {
  const paginator = paginateListUserPools({ client }, {} as any);

  const userPoolNames = [];

  for await (const page of paginator) {
    const names = page.UserPools.map((pool) => pool.Name);
    userPoolNames.push(...names);
  }

  console.log("User pool names: ");
  console.log(userPoolNames.join("\n"));
  return userPoolNames;
};
