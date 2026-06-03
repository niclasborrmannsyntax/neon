export type HashDemoState = {
  method: "custom" | "argon2";
  explanation: string;
  inputLength: number;
  salt: string;
  output: string;
  verified: boolean;
  lastSubmittedPassword: string;
  lastVerifyInput: string;
  verifyResult: string;
  error: string;
};

export const initialCustomState: HashDemoState = {
  method: "custom",
  explanation: "",
  inputLength: 0,
  salt: "",
  output: "",
  verified: false,
  lastSubmittedPassword: "",
  lastVerifyInput: "",
  verifyResult: "",
  error: "",
};

export const initialArgon2State: HashDemoState = {
  method: "argon2",
  explanation: "",
  inputLength: 0,
  salt: "",
  output: "",
  verified: false,
  lastSubmittedPassword: "",
  lastVerifyInput: "",
  verifyResult: "",
  error: "",
};
