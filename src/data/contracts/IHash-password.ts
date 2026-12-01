export interface IHashPassword {
  hashpassword: (password: string) => Promise<string>;
  comparepassword: (hash: string, password: string) => Promise<boolean>;
}
