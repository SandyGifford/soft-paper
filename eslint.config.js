import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";

export default [
	{
		ignores: ["**/node_modules", "**/dist", "**/coverage", "**/storybook-static"],
	},
	{
		plugins: {
			imports: {
				rules: {
					"scss-last": {
						meta: {
							type: "layout",
							docs: { description: "Require SCSS imports to appear after other imports." },
							schema: [],
							messages: { scssLast: "SCSS imports must appear after all other imports." },
						},
						create(context) {
							let scssImportSeen = false;
							return {
								ImportDeclaration(node) {
									const source = node.source.value;
									if (typeof source !== "string") return;
									if (/\.scss(?:[?#].*)?$/i.test(source)) {
										scssImportSeen = true;
									} else if (scssImportSeen) {
										context.report({ node, messageId: "scssLast" });
									}
								},
							};
						},
					},
				},
			},
		},
	},
	js.configs.recommended,
	...tseslint.configs.recommended,
	{
		files: ["**/*.{js,jsx,ts,tsx}"],
		languageOptions: {
			parserOptions: {
				ecmaVersion: "latest",
				sourceType: "module",
			},
		},
		rules: {
			"imports/scss-last": "error",
			"linebreak-style": ["error", "unix"],
			quotes: ["error", "double", { avoidEscape: true }],
			semi: ["error", "always"],
			"no-unused-vars": "off",
			"prefer-const": "error",
			"no-var": "error",
			eqeqeq: ["error", "always"],
			"no-nested-ternary": "warn",
			"no-console": "error",
		},
	},
	{
		files: ["**/*.{ts,tsx}"],
		languageOptions: {
			parser: tseslint.parser,
			parserOptions: {
				project: ["./tsconfig.json", "./tsconfig.storybook.json"],
			},
		},
		rules: {
			"@typescript-eslint/no-unused-vars": [
				"error",
				{
					args: "none",
					varsIgnorePattern: "^_",
				},
			],
			"@typescript-eslint/no-explicit-any": "error",
			"@typescript-eslint/prefer-readonly": "error",
			"@typescript-eslint/consistent-type-imports": "error",
		},
	},
	{
		files: ["{src,stories,.storybook}/**/*.{js,jsx,ts,tsx}"],
		plugins: { "react-hooks": reactHooks },
		rules: {
			"react-hooks/rules-of-hooks": "error",
			"react-hooks/exhaustive-deps": "error",
		},
	},
];
