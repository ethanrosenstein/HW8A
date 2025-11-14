module.exports = class Account {
  constructor(name) {
    this.name = name;
    this.credits = 0;
  }
  credit(credits) {
    this.credits = credits;
  }
  describe() {
    return `owner: ${this.name}, balance: ${this.credits}`;
  }

}