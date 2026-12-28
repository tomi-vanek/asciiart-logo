declare function logo(options: logo.Options): logo.Builder;

declare namespace logo {
  interface Options {
    name: string;
    version?: string;
    description?: string;
    font?: string;
    padding?: number;
    margin?: number;
    lineChars?: number;
    borderColor?: string;
    logoColor?: string;
    textColor?: string;
  }

  interface Builder {
    left(text: string): this;
    right(text: string): this;
    center(text: string): this;
    wrap(text: string): this;
    emptyLine(): this;
    emptyLines(count?: number): this;
    render(): string;
  }
}

export = logo;
