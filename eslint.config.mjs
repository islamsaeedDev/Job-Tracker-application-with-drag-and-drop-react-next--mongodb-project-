import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
	...nextVitals,
	...nextTs,

	// ← object منفصل للـ rules
	{
		rules: {
			"padding-line-between-statements": [
				"error",
				{ blankLine: "always", prev: "*", next: "function" },
				{ blankLine: "always", prev: "function", next: "*" },
			],
		},
	},

	// ← globalIgnores لوحده
	globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
