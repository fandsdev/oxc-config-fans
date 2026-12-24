# Rules

Every rule this config can enable, with its status and the option that turns
it on. Generated from `src/oxlint/configs` by `pnpm build`.

✅ Enabled as an error.\
⚠️ Enabled as a warning.\
🚫 Turned off on purpose.\
No icon: oxlint has the rule, but this config doesn't enable it.

**Enabled by** is the option that sets the status, `default` means no
option is needed. A rule that differs between files shows its strictest
status, so `error` in `.ts` files and `off` in tests counts as ✅.

Plugins this config never enables are left out: `jest`, `jsdoc`, `jsx-a11y`. Rules of JS
plugins are listed only when this config sets them, since oxlint can't list
the rest.

| Plugin                                      | Enabled | Off | Not enabled |
| ------------------------------------------- | ------- | --- | ----------- |
| [eslint](#eslint)                           | 137     | 4   | 46          |
| [import](#import)                           | 13      | 1   | 19          |
| [nextjs](#nextjs)                           | 21      | 0   | 0           |
| [node](#node)                               | 5       | 0   | 6           |
| [oxc](#oxc)                                 | 18      | 0   | 9           |
| [promise](#promise)                         | 10      | 1   | 5           |
| [react](#react)                             | 47      | 1   | 37          |
| [react-perf](#react-perf)                   | 0       | 0   | 4           |
| [typescript](#typescript)                   | 54      | 7   | 52          |
| [unicorn](#unicorn)                         | 122     | 10  | 6           |
| [vitest](#vitest)                           | 19      | 0   | 60          |
| [vue](#vue)                                 | 39      | 0   | 7           |
| [@tanstack/query](#tanstackquery)           | 7       | 0   | ?           |
| [de-morgan](#de-morgan)                     | 2       | 0   | ?           |
| [e18e](#e18e)                               | 20      | 0   | ?           |
| [perfectionist](#perfectionist)             | 3       | 0   | ?           |
| [vuejs-accessibility](#vuejs-accessibility) | 20      | 0   | ?           |

## eslint

| Rule                                                                                                                        | Status | Enabled by   | Category    |
| --------------------------------------------------------------------------------------------------------------------------- | ------ | ------------ | ----------- |
| [accessor-pairs](https://oxc.rs/docs/guide/usage/linter/rules/eslint/accessor-pairs.html)                                   | ✅     | `default`    | pedantic    |
| [array-callback-return](https://oxc.rs/docs/guide/usage/linter/rules/eslint/array-callback-return.html)                     | ✅     | `default`    | pedantic    |
| [arrow-body-style](https://oxc.rs/docs/guide/usage/linter/rules/eslint/arrow-body-style.html)                               |        |              | style       |
| [block-scoped-var](https://oxc.rs/docs/guide/usage/linter/rules/eslint/block-scoped-var.html)                               | ✅     | `default`    | suspicious  |
| [capitalized-comments](https://oxc.rs/docs/guide/usage/linter/rules/eslint/capitalized-comments.html)                       |        |              | style       |
| [class-methods-use-this](https://oxc.rs/docs/guide/usage/linter/rules/eslint/class-methods-use-this.html)                   | ✅     | `default`    | restriction |
| [complexity](https://oxc.rs/docs/guide/usage/linter/rules/eslint/complexity.html)                                           |        |              | restriction |
| [constructor-super](https://oxc.rs/docs/guide/usage/linter/rules/eslint/constructor-super.html)                             | ✅     | `default`    | correctness |
| [curly](https://oxc.rs/docs/guide/usage/linter/rules/eslint/curly.html)                                                     | ✅     | `default`    | style       |
| [default-case](https://oxc.rs/docs/guide/usage/linter/rules/eslint/default-case.html)                                       |        |              | restriction |
| [default-case-last](https://oxc.rs/docs/guide/usage/linter/rules/eslint/default-case-last.html)                             | ✅     | `default`    | style       |
| [default-param-last](https://oxc.rs/docs/guide/usage/linter/rules/eslint/default-param-last.html)                           | ✅     | `default`    | style       |
| [eqeqeq](https://oxc.rs/docs/guide/usage/linter/rules/eslint/eqeqeq.html)                                                   | ✅     | `default`    | pedantic    |
| [for-direction](https://oxc.rs/docs/guide/usage/linter/rules/eslint/for-direction.html)                                     | ✅     | `default`    | correctness |
| [func-name-matching](https://oxc.rs/docs/guide/usage/linter/rules/eslint/func-name-matching.html)                           | ✅     | `default`    | style       |
| [func-names](https://oxc.rs/docs/guide/usage/linter/rules/eslint/func-names.html)                                           |        |              | style       |
| [func-style](https://oxc.rs/docs/guide/usage/linter/rules/eslint/func-style.html)                                           |        |              | style       |
| [getter-return](https://oxc.rs/docs/guide/usage/linter/rules/eslint/getter-return.html)                                     | ✅     | `default`    | correctness |
| [grouped-accessor-pairs](https://oxc.rs/docs/guide/usage/linter/rules/eslint/grouped-accessor-pairs.html)                   | ✅     | `default`    | style       |
| [guard-for-in](https://oxc.rs/docs/guide/usage/linter/rules/eslint/guard-for-in.html)                                       | ✅     | `default`    | style       |
| [id-denylist](https://oxc.rs/docs/guide/usage/linter/rules/eslint/id-denylist.html)                                         | ✅     | `default`    | style       |
| [id-length](https://oxc.rs/docs/guide/usage/linter/rules/eslint/id-length.html)                                             |        |              | style       |
| [id-match](https://oxc.rs/docs/guide/usage/linter/rules/eslint/id-match.html)                                               |        |              | style       |
| [init-declarations](https://oxc.rs/docs/guide/usage/linter/rules/eslint/init-declarations.html)                             | ✅     | `default`    | style       |
| [logical-assignment-operators](https://oxc.rs/docs/guide/usage/linter/rules/eslint/logical-assignment-operators.html)       |        |              | style       |
| [max-classes-per-file](https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-classes-per-file.html)                       | ✅     | `default`    | pedantic    |
| [max-depth](https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-depth.html)                                             | ✅     | `default`    | pedantic    |
| [max-lines](https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-lines.html)                                             |        |              | pedantic    |
| [max-lines-per-function](https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-lines-per-function.html)                   |        |              | pedantic    |
| [max-nested-callbacks](https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-nested-callbacks.html)                       | ✅     | `default`    | pedantic    |
| [max-params](https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-params.html)                                           |        |              | style       |
| [max-statements](https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-statements.html)                                   |        |              | style       |
| [new-cap](https://oxc.rs/docs/guide/usage/linter/rules/eslint/new-cap.html)                                                 | ✅     | `default`    | style       |
| [no-alert](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-alert.html)                                               |        |              | restriction |
| [no-array-constructor](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-array-constructor.html)                       | ✅     | `default`    | pedantic    |
| [no-async-promise-executor](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-async-promise-executor.html)             | ✅     | `default`    | correctness |
| [no-await-in-loop](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-await-in-loop.html)                               |        |              | perf        |
| [no-bitwise](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-bitwise.html)                                           | ✅     | `default`    | restriction |
| [no-caller](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-caller.html)                                             | ✅     | `default`    | correctness |
| [no-case-declarations](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-case-declarations.html)                       | ✅     | `default`    | pedantic    |
| [no-class-assign](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-class-assign.html)                                 | ✅     | `default`    | correctness |
| [no-compare-neg-zero](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-compare-neg-zero.html)                         | ✅     | `default`    | correctness |
| [no-cond-assign](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-cond-assign.html)                                   | ✅     | `default`    | correctness |
| [no-console](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-console.html)                                           | ✅     | `default`    | restriction |
| [no-const-assign](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-const-assign.html)                                 | ✅     | `default`    | correctness |
| [no-constant-binary-expression](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-constant-binary-expression.html)     | ✅     | `default`    | correctness |
| [no-constant-condition](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-constant-condition.html)                     | ✅     | `default`    | correctness |
| [no-constructor-return](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-constructor-return.html)                     | ✅     | `default`    | pedantic    |
| [no-continue](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-continue.html)                                         |        |              | style       |
| [no-control-regex](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-control-regex.html)                               | ✅     | `default`    | correctness |
| [no-debugger](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-debugger.html)                                         | ✅     | `default`    | correctness |
| [no-delete-var](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-delete-var.html)                                     | ✅     | `default`    | correctness |
| [no-div-regex](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-div-regex.html)                                       | ✅     | `default`    | restriction |
| [no-dupe-class-members](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-dupe-class-members.html)                     | ✅     | `default`    | correctness |
| [no-dupe-else-if](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-dupe-else-if.html)                                 | ✅     | `default`    | correctness |
| [no-dupe-keys](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-dupe-keys.html)                                       | ✅     | `default`    | correctness |
| [no-duplicate-case](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-duplicate-case.html)                             | ✅     | `default`    | correctness |
| [no-duplicate-imports](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-duplicate-imports.html)                       |        |              | style       |
| [no-else-return](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-else-return.html)                                   |        |              | pedantic    |
| [no-empty](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-empty.html)                                               | ✅     | `default`    | restriction |
| [no-empty-character-class](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-empty-character-class.html)               | ✅     | `default`    | correctness |
| [no-empty-function](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-empty-function.html)                             | ✅     | `default`    | restriction |
| [no-empty-pattern](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-empty-pattern.html)                               | ✅     | `default`    | correctness |
| [no-empty-static-block](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-empty-static-block.html)                     | ✅     | `default`    | correctness |
| [no-eq-null](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-eq-null.html)                                           | ✅     | `default`    | restriction |
| [no-eval](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-eval.html)                                                 | ✅     | `default`    | correctness |
| [no-ex-assign](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-ex-assign.html)                                       | ✅     | `default`    | correctness |
| [no-extend-native](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-extend-native.html)                               | ✅     | `default`    | suspicious  |
| [no-extra-bind](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-extra-bind.html)                                     | ✅     | `default`    | suspicious  |
| [no-extra-boolean-cast](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-extra-boolean-cast.html)                     | ✅     | `default`    | correctness |
| [no-extra-label](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-extra-label.html)                                   | ✅     | `default`    | style       |
| [no-fallthrough](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-fallthrough.html)                                   | ✅     | `default`    | pedantic    |
| [no-func-assign](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-func-assign.html)                                   | ✅     | `default`    | correctness |
| [no-global-assign](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-global-assign.html)                               | ✅     | `default`    | correctness |
| [no-implicit-coercion](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-implicit-coercion.html)                       |        |              | style       |
| [no-implicit-globals](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-implicit-globals.html)                         |        |              | restriction |
| [no-implied-eval](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-implied-eval.html)                                 | ✅     | `default`    | suspicious  |
| [no-import-assign](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-import-assign.html)                               | ✅     | `default`    | correctness |
| [no-inline-comments](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-inline-comments.html)                           |        |              | pedantic    |
| [no-inner-declarations](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-inner-declarations.html)                     | ✅     | `default`    | pedantic    |
| [no-invalid-regexp](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-invalid-regexp.html)                             | ✅     | `default`    | correctness |
| [no-irregular-whitespace](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-irregular-whitespace.html)                 | 🚫     | `default`    | correctness |
| [no-iterator](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-iterator.html)                                         | ✅     | `default`    | correctness |
| [no-label-var](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-label-var.html)                                       | ✅     | `default`    | style       |
| [no-labels](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-labels.html)                                             | ✅     | `default`    | style       |
| [no-lone-blocks](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-lone-blocks.html)                                   | ✅     | `default`    | style       |
| [no-lonely-if](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-lonely-if.html)                                       | ✅     | `default`    | pedantic    |
| [no-loop-func](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-loop-func.html)                                       | ✅     | `default`    | pedantic    |
| [no-loss-of-precision](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-loss-of-precision.html)                       | ✅     | `default`    | correctness |
| [no-magic-numbers](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-magic-numbers.html)                               |        |              | style       |
| [no-misleading-character-class](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-misleading-character-class.html)     | ✅     | `default`    | correctness |
| [no-multi-assign](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-multi-assign.html)                                 | ✅     | `default`    | style       |
| [no-multi-str](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-multi-str.html)                                       | ✅     | `default`    | style       |
| [no-negated-condition](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-negated-condition.html)                       | ✅     | `default`    | pedantic    |
| [no-nested-ternary](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-nested-ternary.html)                             | 🚫     | `default`    | style       |
| [no-new](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-new.html)                                                   | ✅     | `default`    | suspicious  |
| [no-new-func](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-new-func.html)                                         | ✅     | `default`    | style       |
| [no-new-native-nonconstructor](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-new-native-nonconstructor.html)       | ✅     | `default`    | correctness |
| [no-new-wrappers](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-new-wrappers.html)                                 | ✅     | `default`    | pedantic    |
| [no-nonoctal-decimal-escape](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-nonoctal-decimal-escape.html)           | ✅     | `default`    | correctness |
| [no-obj-calls](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-obj-calls.html)                                       | ✅     | `default`    | correctness |
| [no-object-constructor](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-object-constructor.html)                     | ✅     | `default`    | pedantic    |
| [no-param-reassign](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-param-reassign.html)                             | ✅     | `default`    | restriction |
| [no-plusplus](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-plusplus.html)                                         |        |              | restriction |
| [no-promise-executor-return](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-promise-executor-return.html)           |        |              | pedantic    |
| [no-proto](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-proto.html)                                               | ✅     | `default`    | restriction |
| [no-prototype-builtins](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-prototype-builtins.html)                     | ✅     | `default`    | pedantic    |
| [no-redeclare](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-redeclare.html)                                       | ✅     | `default`    | pedantic    |
| [no-regex-spaces](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-regex-spaces.html)                                 | ✅     | `default`    | restriction |
| [no-restricted-exports](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-restricted-exports.html)                     |        |              | nursery     |
| [no-restricted-globals](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-restricted-globals.html)                     | ✅     | `default`    | restriction |
| [no-restricted-imports](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-restricted-imports.html)                     | ✅     | `default`    | restriction |
| [no-restricted-properties](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-restricted-properties.html)               |        |              | restriction |
| [no-return-assign](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-return-assign.html)                               | ✅     | `default`    | style       |
| [no-script-url](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-script-url.html)                                     | ✅     | `default`    | style       |
| [no-self-assign](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-self-assign.html)                                   | ✅     | `default`    | correctness |
| [no-self-compare](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-self-compare.html)                                 | ✅     | `default`    | pedantic    |
| [no-sequences](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-sequences.html)                                       | ✅     | `default`    | restriction |
| [no-setter-return](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-setter-return.html)                               | ✅     | `default`    | correctness |
| [no-shadow](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-shadow.html)                                             | ✅     | `default`    | suspicious  |
| [no-shadow-restricted-names](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-shadow-restricted-names.html)           | ✅     | `default`    | correctness |
| [no-sparse-arrays](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-sparse-arrays.html)                               | ✅     | `default`    | correctness |
| [no-template-curly-in-string](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-template-curly-in-string.html)         | ✅     | `default`    | style       |
| [no-ternary](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-ternary.html)                                           |        |              | style       |
| [no-this-before-super](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-this-before-super.html)                       | ✅     | `default`    | correctness |
| [no-throw-literal](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-throw-literal.html)                               | ✅     | `default`    | pedantic    |
| [no-unassigned-vars](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unassigned-vars.html)                           | ✅     | `default`    | correctness |
| [no-undef](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-undef.html)                                               | 🚫     | `typescript` | nursery     |
| [no-undefined](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-undefined.html)                                       |        |              | restriction |
| [no-underscore-dangle](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-underscore-dangle.html)                       | 🚫     | `default`    | suspicious  |
| [no-unexpected-multiline](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unexpected-multiline.html)                 | ✅     | `default`    | suspicious  |
| [no-unmodified-loop-condition](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unmodified-loop-condition.html)       | ✅     | `default`    | suspicious  |
| [no-unneeded-ternary](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unneeded-ternary.html)                         | ✅     | `default`    | suspicious  |
| [no-unreachable](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unreachable.html)                                   | ✅     | `default`    | correctness |
| [no-unreachable-loop](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unreachable-loop.html)                         |        |              | nursery     |
| [no-unsafe-finally](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unsafe-finally.html)                             | ✅     | `default`    | correctness |
| [no-unsafe-negation](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unsafe-negation.html)                           | ✅     | `default`    | correctness |
| [no-unsafe-optional-chaining](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unsafe-optional-chaining.html)         | ✅     | `default`    | correctness |
| [no-unused-expressions](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unused-expressions.html)                     | ✅     | `default`    | correctness |
| [no-unused-labels](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unused-labels.html)                               | ✅     | `default`    | correctness |
| [no-unused-private-class-members](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unused-private-class-members.html) | ✅     | `default`    | correctness |
| [no-unused-vars](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unused-vars.html)                                   | ✅     | `default`    | correctness |
| [no-use-before-define](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-use-before-define.html)                       |        |              | restriction |
| [no-useless-assignment](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-assignment.html)                     |        |              | nursery     |
| [no-useless-backreference](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-backreference.html)               | ✅     | `default`    | correctness |
| [no-useless-call](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-call.html)                                 | ✅     | `default`    | perf        |
| [no-useless-catch](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-catch.html)                               | ✅     | `default`    | correctness |
| [no-useless-computed-key](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-computed-key.html)                 |        |              | style       |
| [no-useless-concat](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-concat.html)                             | ✅     | `default`    | suspicious  |
| [no-useless-constructor](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-constructor.html)                   | ✅     | `default`    | suspicious  |
| [no-useless-escape](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-escape.html)                             | ✅     | `default`    | correctness |
| [no-useless-rename](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-rename.html)                             | ✅     | `default`    | correctness |
| [no-useless-return](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-return.html)                             | ✅     | `default`    | pedantic    |
| [no-var](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-var.html)                                                   | ✅     | `default`    | restriction |
| [no-void](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-void.html)                                                 |        |              | restriction |
| [no-warning-comments](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-warning-comments.html)                         |        |              | pedantic    |
| [no-with](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-with.html)                                                 | ✅     | `default`    | correctness |
| [object-shorthand](https://oxc.rs/docs/guide/usage/linter/rules/eslint/object-shorthand.html)                               | ✅     | `default`    | style       |
| [one-var](https://oxc.rs/docs/guide/usage/linter/rules/eslint/one-var.html)                                                 |        |              | style       |
| [operator-assignment](https://oxc.rs/docs/guide/usage/linter/rules/eslint/operator-assignment.html)                         | ✅     | `default`    | style       |
| [prefer-arrow-callback](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-arrow-callback.html)                     |        |              | style       |
| [prefer-const](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-const.html)                                       | ✅     | `default`    | style       |
| [prefer-destructuring](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-destructuring.html)                       |        |              | style       |
| [prefer-exponentiation-operator](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-exponentiation-operator.html)   | ✅     | `default`    | style       |
| [prefer-named-capture-group](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-named-capture-group.html)           |        |              | style       |
| [prefer-numeric-literals](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-numeric-literals.html)                 | ✅     | `default`    | style       |
| [prefer-object-has-own](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-object-has-own.html)                     |        |              | style       |
| [prefer-object-spread](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-object-spread.html)                       | ✅     | `default`    | style       |
| [prefer-promise-reject-errors](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-promise-reject-errors.html)       | ✅     | `default`    | pedantic    |
| [prefer-regex-literals](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-regex-literals.html)                     |        |              | style       |
| [prefer-rest-params](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-rest-params.html)                           | ✅     | `default`    | style       |
| [prefer-spread](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-spread.html)                                     | ✅     | `default`    | style       |
| [prefer-template](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-template.html)                                 |        |              | style       |
| [preserve-caught-error](https://oxc.rs/docs/guide/usage/linter/rules/eslint/preserve-caught-error.html)                     | ✅     | `default`    | suspicious  |
| [radix](https://oxc.rs/docs/guide/usage/linter/rules/eslint/radix.html)                                                     |        |              | pedantic    |
| [require-await](https://oxc.rs/docs/guide/usage/linter/rules/eslint/require-await.html)                                     |        |              | pedantic    |
| [require-unicode-regexp](https://oxc.rs/docs/guide/usage/linter/rules/eslint/require-unicode-regexp.html)                   |        |              | pedantic    |
| [require-yield](https://oxc.rs/docs/guide/usage/linter/rules/eslint/require-yield.html)                                     | ✅     | `default`    | correctness |
| [sort-imports](https://oxc.rs/docs/guide/usage/linter/rules/eslint/sort-imports.html)                                       |        |              | style       |
| [sort-keys](https://oxc.rs/docs/guide/usage/linter/rules/eslint/sort-keys.html)                                             |        |              | style       |
| [sort-vars](https://oxc.rs/docs/guide/usage/linter/rules/eslint/sort-vars.html)                                             | ✅     | `default`    | pedantic    |
| [symbol-description](https://oxc.rs/docs/guide/usage/linter/rules/eslint/symbol-description.html)                           | ✅     | `default`    | pedantic    |
| [unicode-bom](https://oxc.rs/docs/guide/usage/linter/rules/eslint/unicode-bom.html)                                         | ✅     | `default`    | restriction |
| [use-isnan](https://oxc.rs/docs/guide/usage/linter/rules/eslint/use-isnan.html)                                             | ✅     | `default`    | correctness |
| [valid-typeof](https://oxc.rs/docs/guide/usage/linter/rules/eslint/valid-typeof.html)                                       | ✅     | `default`    | correctness |
| [vars-on-top](https://oxc.rs/docs/guide/usage/linter/rules/eslint/vars-on-top.html)                                         | ✅     | `default`    | style       |
| [yoda](https://oxc.rs/docs/guide/usage/linter/rules/eslint/yoda.html)                                                       | ✅     | `default`    | style       |

## import

| Rule                                                                                                                        | Status | Enabled by | Category    |
| --------------------------------------------------------------------------------------------------------------------------- | ------ | ---------- | ----------- |
| [consistent-type-specifier-style](https://oxc.rs/docs/guide/usage/linter/rules/import/consistent-type-specifier-style.html) | ✅     | `default`  | style       |
| [default](https://oxc.rs/docs/guide/usage/linter/rules/import/default.html)                                                 | ✅     | `default`  | correctness |
| [export](https://oxc.rs/docs/guide/usage/linter/rules/import/export.html)                                                   |        |            | nursery     |
| [exports-last](https://oxc.rs/docs/guide/usage/linter/rules/import/exports-last.html)                                       |        |            | style       |
| [extensions](https://oxc.rs/docs/guide/usage/linter/rules/import/extensions.html)                                           |        |            | restriction |
| [first](https://oxc.rs/docs/guide/usage/linter/rules/import/first.html)                                                     | ✅     | `default`  | style       |
| [group-exports](https://oxc.rs/docs/guide/usage/linter/rules/import/group-exports.html)                                     |        |            | style       |
| [max-dependencies](https://oxc.rs/docs/guide/usage/linter/rules/import/max-dependencies.html)                               |        |            | pedantic    |
| [named](https://oxc.rs/docs/guide/usage/linter/rules/import/named.html)                                                     |        |            | nursery     |
| [namespace](https://oxc.rs/docs/guide/usage/linter/rules/import/namespace.html)                                             | ✅     | `default`  | correctness |
| [newline-after-import](https://oxc.rs/docs/guide/usage/linter/rules/import/newline-after-import.html)                       |        |            | style       |
| [no-absolute-path](https://oxc.rs/docs/guide/usage/linter/rules/import/no-absolute-path.html)                               | ✅     | `default`  | suspicious  |
| [no-amd](https://oxc.rs/docs/guide/usage/linter/rules/import/no-amd.html)                                                   |        |            | restriction |
| [no-anonymous-default-export](https://oxc.rs/docs/guide/usage/linter/rules/import/no-anonymous-default-export.html)         |        |            | style       |
| [no-commonjs](https://oxc.rs/docs/guide/usage/linter/rules/import/no-commonjs.html)                                         |        |            | restriction |
| [no-cycle](https://oxc.rs/docs/guide/usage/linter/rules/import/no-cycle.html)                                               |        |            | restriction |
| [no-default-export](https://oxc.rs/docs/guide/usage/linter/rules/import/no-default-export.html)                             |        |            | restriction |
| [no-duplicates](https://oxc.rs/docs/guide/usage/linter/rules/import/no-duplicates.html)                                     | ✅     | `default`  | style       |
| [no-dynamic-require](https://oxc.rs/docs/guide/usage/linter/rules/import/no-dynamic-require.html)                           |        |            | restriction |
| [no-empty-named-blocks](https://oxc.rs/docs/guide/usage/linter/rules/import/no-empty-named-blocks.html)                     | ✅     | `default`  | suspicious  |
| [no-mutable-exports](https://oxc.rs/docs/guide/usage/linter/rules/import/no-mutable-exports.html)                           | ✅     | `default`  | style       |
| [no-named-as-default](https://oxc.rs/docs/guide/usage/linter/rules/import/no-named-as-default.html)                         | ✅     | `default`  | suspicious  |
| [no-named-as-default-member](https://oxc.rs/docs/guide/usage/linter/rules/import/no-named-as-default-member.html)           | ✅     | `default`  | suspicious  |
| [no-named-default](https://oxc.rs/docs/guide/usage/linter/rules/import/no-named-default.html)                               | ✅     | `default`  | style       |
| [no-named-export](https://oxc.rs/docs/guide/usage/linter/rules/import/no-named-export.html)                                 |        |            | style       |
| [no-namespace](https://oxc.rs/docs/guide/usage/linter/rules/import/no-namespace.html)                                       |        |            | style       |
| [no-nodejs-modules](https://oxc.rs/docs/guide/usage/linter/rules/import/no-nodejs-modules.html)                             |        |            | style       |
| [no-relative-parent-imports](https://oxc.rs/docs/guide/usage/linter/rules/import/no-relative-parent-imports.html)           |        |            | restriction |
| [no-self-import](https://oxc.rs/docs/guide/usage/linter/rules/import/no-self-import.html)                                   | ✅     | `default`  | suspicious  |
| [no-unassigned-import](https://oxc.rs/docs/guide/usage/linter/rules/import/no-unassigned-import.html)                       | 🚫     | `default`  | suspicious  |
| [no-webpack-loader-syntax](https://oxc.rs/docs/guide/usage/linter/rules/import/no-webpack-loader-syntax.html)               | ✅     | `default`  | restriction |
| [prefer-default-export](https://oxc.rs/docs/guide/usage/linter/rules/import/prefer-default-export.html)                     |        |            | style       |
| [unambiguous](https://oxc.rs/docs/guide/usage/linter/rules/import/unambiguous.html)                                         |        |            | restriction |

## nextjs

| Rule                                                                                                                                                    | Status | Enabled by | Category    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ---------- | ----------- |
| [google-font-display](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/google-font-display.html)                                                     | ✅     | `nextjs`   | correctness |
| [google-font-preconnect](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/google-font-preconnect.html)                                               | ✅     | `nextjs`   | correctness |
| [inline-script-id](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/inline-script-id.html)                                                           | ✅     | `nextjs`   | correctness |
| [next-script-for-ga](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/next-script-for-ga.html)                                                       | ✅     | `nextjs`   | correctness |
| [no-assign-module-variable](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-assign-module-variable.html)                                         | ✅     | `nextjs`   | correctness |
| [no-async-client-component](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-async-client-component.html)                                         | ✅     | `nextjs`   | correctness |
| [no-before-interactive-script-outside-document](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-before-interactive-script-outside-document.html) | ✅     | `nextjs`   | correctness |
| [no-css-tags](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-css-tags.html)                                                                     | ✅     | `nextjs`   | correctness |
| [no-document-import-in-page](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-document-import-in-page.html)                                       | ✅     | `nextjs`   | correctness |
| [no-duplicate-head](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-duplicate-head.html)                                                         | ✅     | `nextjs`   | correctness |
| [no-head-element](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-head-element.html)                                                             | ✅     | `nextjs`   | correctness |
| [no-head-import-in-document](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-head-import-in-document.html)                                       | ✅     | `nextjs`   | correctness |
| [no-html-link-for-pages](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-html-link-for-pages.html)                                               | ✅     | `nextjs`   | correctness |
| [no-img-element](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-img-element.html)                                                               | ✅     | `nextjs`   | correctness |
| [no-page-custom-font](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-page-custom-font.html)                                                     | ✅     | `nextjs`   | correctness |
| [no-script-component-in-head](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-script-component-in-head.html)                                     | ✅     | `nextjs`   | correctness |
| [no-styled-jsx-in-document](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-styled-jsx-in-document.html)                                         | ✅     | `nextjs`   | correctness |
| [no-sync-scripts](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-sync-scripts.html)                                                             | ✅     | `nextjs`   | correctness |
| [no-title-in-document-head](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-title-in-document-head.html)                                         | ✅     | `nextjs`   | correctness |
| [no-typos](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-typos.html)                                                                           | ✅     | `nextjs`   | correctness |
| [no-unwanted-polyfillio](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-unwanted-polyfillio.html)                                               | ✅     | `nextjs`   | correctness |

## node

| Rule                                                                                              | Status | Enabled by | Category    |
| ------------------------------------------------------------------------------------------------- | ------ | ---------- | ----------- |
| [callback-return](https://oxc.rs/docs/guide/usage/linter/rules/node/callback-return.html)         |        |            | style       |
| [exports-style](https://oxc.rs/docs/guide/usage/linter/rules/node/exports-style.html)             |        |            | style       |
| [global-require](https://oxc.rs/docs/guide/usage/linter/rules/node/global-require.html)           | ✅     | `default`  | style       |
| [handle-callback-err](https://oxc.rs/docs/guide/usage/linter/rules/node/handle-callback-err.html) | ✅     | `default`  | restriction |
| [no-exports-assign](https://oxc.rs/docs/guide/usage/linter/rules/node/no-exports-assign.html)     | ✅     | `default`  | suspicious  |
| [no-mixed-requires](https://oxc.rs/docs/guide/usage/linter/rules/node/no-mixed-requires.html)     |        |            | style       |
| [no-new-require](https://oxc.rs/docs/guide/usage/linter/rules/node/no-new-require.html)           | ✅     | `default`  | restriction |
| [no-path-concat](https://oxc.rs/docs/guide/usage/linter/rules/node/no-path-concat.html)           | ✅     | `default`  | restriction |
| [no-process-env](https://oxc.rs/docs/guide/usage/linter/rules/node/no-process-env.html)           |        |            | restriction |
| [no-sync](https://oxc.rs/docs/guide/usage/linter/rules/node/no-sync.html)                         |        |            | style       |
| [no-top-level-await](https://oxc.rs/docs/guide/usage/linter/rules/node/no-top-level-await.html)   |        |            | restriction |

## oxc

| Rule                                                                                                                 | Status | Enabled by | Category    |
| -------------------------------------------------------------------------------------------------------------------- | ------ | ---------- | ----------- |
| [approx-constant](https://oxc.rs/docs/guide/usage/linter/rules/oxc/approx-constant.html)                             | ✅     | `default`  | suspicious  |
| [bad-array-method-on-arguments](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-array-method-on-arguments.html) | ✅     | `default`  | correctness |
| [bad-bitwise-operator](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-bitwise-operator.html)                   |        |            | restriction |
| [bad-char-at-comparison](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-char-at-comparison.html)               | ✅     | `default`  | correctness |
| [bad-comparison-sequence](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-comparison-sequence.html)             | ✅     | `default`  | correctness |
| [bad-match-all-arg](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-match-all-arg.html)                         | ✅     | `default`  | correctness |
| [bad-min-max-func](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-min-max-func.html)                           | ✅     | `default`  | correctness |
| [bad-object-literal-comparison](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-object-literal-comparison.html) | ✅     | `default`  | correctness |
| [bad-replace-all-arg](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-replace-all-arg.html)                     | ✅     | `default`  | correctness |
| [branches-sharing-code](https://oxc.rs/docs/guide/usage/linter/rules/oxc/branches-sharing-code.html)                 |        |            | pedantic    |
| [const-comparisons](https://oxc.rs/docs/guide/usage/linter/rules/oxc/const-comparisons.html)                         | ✅     | `default`  | correctness |
| [double-comparisons](https://oxc.rs/docs/guide/usage/linter/rules/oxc/double-comparisons.html)                       | ✅     | `default`  | correctness |
| [erasing-op](https://oxc.rs/docs/guide/usage/linter/rules/oxc/erasing-op.html)                                       | ✅     | `default`  | correctness |
| [misrefactored-assign-op](https://oxc.rs/docs/guide/usage/linter/rules/oxc/misrefactored-assign-op.html)             | ✅     | `default`  | suspicious  |
| [missing-throw](https://oxc.rs/docs/guide/usage/linter/rules/oxc/missing-throw.html)                                 | ✅     | `default`  | correctness |
| [no-accumulating-spread](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-accumulating-spread.html)               |        |            | perf        |
| [no-async-await](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-async-await.html)                               |        |            | restriction |
| [no-async-endpoint-handlers](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-async-endpoint-handlers.html)       | ✅     | `default`  | suspicious  |
| [no-barrel-file](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-barrel-file.html)                               |        |            | restriction |
| [no-const-enum](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-const-enum.html)                                 |        |            | restriction |
| [no-map-spread](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-map-spread.html)                                 |        |            | perf        |
| [no-optional-chaining](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-optional-chaining.html)                   |        |            | restriction |
| [no-rest-spread-properties](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-rest-spread-properties.html)         |        |            | restriction |
| [no-this-in-exported-function](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-this-in-exported-function.html)   | ✅     | `default`  | suspicious  |
| [number-arg-out-of-range](https://oxc.rs/docs/guide/usage/linter/rules/oxc/number-arg-out-of-range.html)             | ✅     | `default`  | correctness |
| [only-used-in-recursion](https://oxc.rs/docs/guide/usage/linter/rules/oxc/only-used-in-recursion.html)               | ✅     | `default`  | correctness |
| [uninvoked-array-callback](https://oxc.rs/docs/guide/usage/linter/rules/oxc/uninvoked-array-callback.html)           | ✅     | `default`  | correctness |

## promise

| Rule                                                                                                             | Status | Enabled by | Category    |
| ---------------------------------------------------------------------------------------------------------------- | ------ | ---------- | ----------- |
| [always-return](https://oxc.rs/docs/guide/usage/linter/rules/promise/always-return.html)                         | 🚫     | `default`  | suspicious  |
| [avoid-new](https://oxc.rs/docs/guide/usage/linter/rules/promise/avoid-new.html)                                 |        |            | style       |
| [catch-or-return](https://oxc.rs/docs/guide/usage/linter/rules/promise/catch-or-return.html)                     | ✅     | `default`  | restriction |
| [no-callback-in-promise](https://oxc.rs/docs/guide/usage/linter/rules/promise/no-callback-in-promise.html)       | ✅     | `default`  | correctness |
| [no-multiple-resolved](https://oxc.rs/docs/guide/usage/linter/rules/promise/no-multiple-resolved.html)           | ✅     | `default`  | suspicious  |
| [no-nesting](https://oxc.rs/docs/guide/usage/linter/rules/promise/no-nesting.html)                               | ⚠️     | `default`  | style       |
| [no-new-statics](https://oxc.rs/docs/guide/usage/linter/rules/promise/no-new-statics.html)                       | ✅     | `default`  | correctness |
| [no-promise-in-callback](https://oxc.rs/docs/guide/usage/linter/rules/promise/no-promise-in-callback.html)       | ✅     | `default`  | suspicious  |
| [no-return-in-finally](https://oxc.rs/docs/guide/usage/linter/rules/promise/no-return-in-finally.html)           | ⚠️     | `default`  | nursery     |
| [no-return-wrap](https://oxc.rs/docs/guide/usage/linter/rules/promise/no-return-wrap.html)                       | ✅     | `default`  | style       |
| [param-names](https://oxc.rs/docs/guide/usage/linter/rules/promise/param-names.html)                             | ✅     | `default`  | style       |
| [prefer-await-to-callbacks](https://oxc.rs/docs/guide/usage/linter/rules/promise/prefer-await-to-callbacks.html) |        |            | style       |
| [prefer-await-to-then](https://oxc.rs/docs/guide/usage/linter/rules/promise/prefer-await-to-then.html)           |        |            | style       |
| [prefer-catch](https://oxc.rs/docs/guide/usage/linter/rules/promise/prefer-catch.html)                           |        |            | style       |
| [spec-only](https://oxc.rs/docs/guide/usage/linter/rules/promise/spec-only.html)                                 |        |            | restriction |
| [valid-params](https://oxc.rs/docs/guide/usage/linter/rules/promise/valid-params.html)                           | ✅     | `default`  | correctness |

## react

| Rule                                                                                                                                   | Status | Enabled by | Category    |
| -------------------------------------------------------------------------------------------------------------------------------------- | ------ | ---------- | ----------- |
| [button-has-type](https://oxc.rs/docs/guide/usage/linter/rules/react/button-has-type.html)                                             |        |            | restriction |
| [capitalized-calls](https://oxc.rs/docs/guide/usage/linter/rules/react/capitalized-calls.html)                                         | ✅     | `react`    | suspicious  |
| [checked-requires-onchange-or-readonly](https://oxc.rs/docs/guide/usage/linter/rules/react/checked-requires-onchange-or-readonly.html) |        |            | pedantic    |
| [display-name](https://oxc.rs/docs/guide/usage/linter/rules/react/display-name.html)                                                   | ✅     | `react`    | pedantic    |
| [error-boundaries](https://oxc.rs/docs/guide/usage/linter/rules/react/error-boundaries.html)                                           | ✅     | `react`    | correctness |
| [exhaustive-deps](https://oxc.rs/docs/guide/usage/linter/rules/react/exhaustive-deps.html)                                             | ✅     | `react`    | correctness |
| [exhaustive-effect-dependencies](https://oxc.rs/docs/guide/usage/linter/rules/react/exhaustive-effect-dependencies.html)               | ✅     | `react`    | suspicious  |
| [forbid-component-props](https://oxc.rs/docs/guide/usage/linter/rules/react/forbid-component-props.html)                               |        |            | restriction |
| [forbid-dom-props](https://oxc.rs/docs/guide/usage/linter/rules/react/forbid-dom-props.html)                                           |        |            | restriction |
| [forbid-elements](https://oxc.rs/docs/guide/usage/linter/rules/react/forbid-elements.html)                                             |        |            | restriction |
| [forward-ref-uses-ref](https://oxc.rs/docs/guide/usage/linter/rules/react/forward-ref-uses-ref.html)                                   | ✅     | `react`    | correctness |
| [function-component-definition](https://oxc.rs/docs/guide/usage/linter/rules/react/function-component-definition.html)                 |        |            | style       |
| [globals](https://oxc.rs/docs/guide/usage/linter/rules/react/globals.html)                                                             | ✅     | `react`    | correctness |
| [hook-use-state](https://oxc.rs/docs/guide/usage/linter/rules/react/hook-use-state.html)                                               |        |            | style       |
| [hooks](https://oxc.rs/docs/guide/usage/linter/rules/react/hooks.html)                                                                 | ✅     | `react`    | suspicious  |
| [iframe-missing-sandbox](https://oxc.rs/docs/guide/usage/linter/rules/react/iframe-missing-sandbox.html)                               | ✅     | `react`    | suspicious  |
| [immutability](https://oxc.rs/docs/guide/usage/linter/rules/react/immutability.html)                                                   | ✅     | `react`    | correctness |
| [incompatible-library](https://oxc.rs/docs/guide/usage/linter/rules/react/incompatible-library.html)                                   | ⚠️     | `react`    | correctness |
| [invariant](https://oxc.rs/docs/guide/usage/linter/rules/react/invariant.html)                                                         |        |            | restriction |
| [jsx-boolean-value](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-boolean-value.html)                                         |        |            | style       |
| [jsx-curly-brace-presence](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-curly-brace-presence.html)                           |        |            | style       |
| [jsx-filename-extension](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-filename-extension.html)                               |        |            | restriction |
| [jsx-fragments](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-fragments.html)                                                 |        |            | style       |
| [jsx-handler-names](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-handler-names.html)                                         |        |            | style       |
| [jsx-key](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-key.html)                                                             | ✅     | `react`    | correctness |
| [jsx-max-depth](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-max-depth.html)                                                 |        |            | style       |
| [jsx-no-comment-textnodes](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-comment-textnodes.html)                           | ✅     | `react`    | suspicious  |
| [jsx-no-constructed-context-values](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-constructed-context-values.html)         |        |            | perf        |
| [jsx-no-duplicate-props](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-duplicate-props.html)                               | ✅     | `react`    | correctness |
| [jsx-no-literals](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-literals.html)                                             |        |            | restriction |
| [jsx-no-script-url](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-script-url.html)                                         | ✅     | `react`    | suspicious  |
| [jsx-no-target-blank](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-target-blank.html)                                     |        |            | pedantic    |
| [jsx-no-undef](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-undef.html)                                                   | ✅     | `react`    | correctness |
| [jsx-no-useless-fragment](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-useless-fragment.html)                             |        |            | pedantic    |
| [jsx-pascal-case](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-pascal-case.html)                                             |        |            | style       |
| [jsx-props-no-spread-multi](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-props-no-spread-multi.html)                         | ✅     | `react`    | correctness |
| [jsx-props-no-spreading](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-props-no-spreading.html)                               |        |            | style       |
| [memo-dependencies](https://oxc.rs/docs/guide/usage/linter/rules/react/memo-dependencies.html)                                         | ✅     | `react`    | suspicious  |
| [no-array-index-key](https://oxc.rs/docs/guide/usage/linter/rules/react/no-array-index-key.html)                                       |        |            | perf        |
| [no-children-prop](https://oxc.rs/docs/guide/usage/linter/rules/react/no-children-prop.html)                                           | ✅     | `react`    | correctness |
| [no-clone-element](https://oxc.rs/docs/guide/usage/linter/rules/react/no-clone-element.html)                                           |        |            | restriction |
| [no-danger](https://oxc.rs/docs/guide/usage/linter/rules/react/no-danger.html)                                                         |        |            | restriction |
| [no-danger-with-children](https://oxc.rs/docs/guide/usage/linter/rules/react/no-danger-with-children.html)                             | ✅     | `react`    | correctness |
| [no-deriving-state-in-effects](https://oxc.rs/docs/guide/usage/linter/rules/react/no-deriving-state-in-effects.html)                   | ✅     | `react`    | perf        |
| [no-did-mount-set-state](https://oxc.rs/docs/guide/usage/linter/rules/react/no-did-mount-set-state.html)                               | ✅     | `react`    | correctness |
| [no-did-update-set-state](https://oxc.rs/docs/guide/usage/linter/rules/react/no-did-update-set-state.html)                             | ✅     | `react`    | correctness |
| [no-direct-mutation-state](https://oxc.rs/docs/guide/usage/linter/rules/react/no-direct-mutation-state.html)                           | ✅     | `react`    | correctness |
| [no-find-dom-node](https://oxc.rs/docs/guide/usage/linter/rules/react/no-find-dom-node.html)                                           | ✅     | `react`    | correctness |
| [no-is-mounted](https://oxc.rs/docs/guide/usage/linter/rules/react/no-is-mounted.html)                                                 | ✅     | `react`    | correctness |
| [no-multi-comp](https://oxc.rs/docs/guide/usage/linter/rules/react/no-multi-comp.html)                                                 |        |            | restriction |
| [no-namespace](https://oxc.rs/docs/guide/usage/linter/rules/react/no-namespace.html)                                                   | ✅     | `react`    | suspicious  |
| [no-object-type-as-default-prop](https://oxc.rs/docs/guide/usage/linter/rules/react/no-object-type-as-default-prop.html)               |        |            | perf        |
| [no-react-children](https://oxc.rs/docs/guide/usage/linter/rules/react/no-react-children.html)                                         |        |            | restriction |
| [no-redundant-should-component-update](https://oxc.rs/docs/guide/usage/linter/rules/react/no-redundant-should-component-update.html)   |        |            | style       |
| [no-render-return-value](https://oxc.rs/docs/guide/usage/linter/rules/react/no-render-return-value.html)                               | ✅     | `react`    | correctness |
| [no-set-state](https://oxc.rs/docs/guide/usage/linter/rules/react/no-set-state.html)                                                   |        |            | style       |
| [no-string-refs](https://oxc.rs/docs/guide/usage/linter/rules/react/no-string-refs.html)                                               | ✅     | `react`    | correctness |
| [no-this-in-sfc](https://oxc.rs/docs/guide/usage/linter/rules/react/no-this-in-sfc.html)                                               | ✅     | `react`    | correctness |
| [no-unescaped-entities](https://oxc.rs/docs/guide/usage/linter/rules/react/no-unescaped-entities.html)                                 | ✅     | `react`    | pedantic    |
| [no-unknown-property](https://oxc.rs/docs/guide/usage/linter/rules/react/no-unknown-property.html)                                     |        |            | restriction |
| [no-unsafe](https://oxc.rs/docs/guide/usage/linter/rules/react/no-unsafe.html)                                                         | ✅     | `react`    | correctness |
| [no-unstable-nested-components](https://oxc.rs/docs/guide/usage/linter/rules/react/no-unstable-nested-components.html)                 | ✅     | `react`    | suspicious  |
| [no-will-update-set-state](https://oxc.rs/docs/guide/usage/linter/rules/react/no-will-update-set-state.html)                           | ✅     | `react`    | correctness |
| [only-export-components](https://oxc.rs/docs/guide/usage/linter/rules/react/only-export-components.html)                               |        |            | restriction |
| [prefer-es6-class](https://oxc.rs/docs/guide/usage/linter/rules/react/prefer-es6-class.html)                                           |        |            | style       |
| [prefer-function-component](https://oxc.rs/docs/guide/usage/linter/rules/react/prefer-function-component.html)                         |        |            | restriction |
| [preserve-manual-memoization](https://oxc.rs/docs/guide/usage/linter/rules/react/preserve-manual-memoization.html)                     | ✅     | `react`    | correctness |
| [purity](https://oxc.rs/docs/guide/usage/linter/rules/react/purity.html)                                                               | ✅     | `react`    | correctness |
| [react-in-jsx-scope](https://oxc.rs/docs/guide/usage/linter/rules/react/react-in-jsx-scope.html)                                       | 🚫     | `react`    | suspicious  |
| [refs](https://oxc.rs/docs/guide/usage/linter/rules/react/refs.html)                                                                   | ✅     | `react`    | correctness |
| [require-render-return](https://oxc.rs/docs/guide/usage/linter/rules/react/require-render-return.html)                                 | ✅     | `react`    | nursery     |
| [rule-suppression](https://oxc.rs/docs/guide/usage/linter/rules/react/rule-suppression.html)                                           |        |            | restriction |
| [rules-of-hooks](https://oxc.rs/docs/guide/usage/linter/rules/react/rules-of-hooks.html)                                               | ✅     | `react`    | pedantic    |
| [self-closing-comp](https://oxc.rs/docs/guide/usage/linter/rules/react/self-closing-comp.html)                                         |        |            | style       |
| [set-state-in-effect](https://oxc.rs/docs/guide/usage/linter/rules/react/set-state-in-effect.html)                                     | ✅     | `react`    | correctness |
| [set-state-in-render](https://oxc.rs/docs/guide/usage/linter/rules/react/set-state-in-render.html)                                     | ✅     | `react`    | correctness |
| [state-in-constructor](https://oxc.rs/docs/guide/usage/linter/rules/react/state-in-constructor.html)                                   |        |            | style       |
| [static-components](https://oxc.rs/docs/guide/usage/linter/rules/react/static-components.html)                                         | ✅     | `react`    | correctness |
| [style-prop-object](https://oxc.rs/docs/guide/usage/linter/rules/react/style-prop-object.html)                                         | ✅     | `react`    | suspicious  |
| [syntax](https://oxc.rs/docs/guide/usage/linter/rules/react/syntax.html)                                                               |        |            | restriction |
| [todo](https://oxc.rs/docs/guide/usage/linter/rules/react/todo.html)                                                                   |        |            | restriction |
| [unsupported-syntax](https://oxc.rs/docs/guide/usage/linter/rules/react/unsupported-syntax.html)                                       | ⚠️     | `react`    | restriction |
| [use-memo](https://oxc.rs/docs/guide/usage/linter/rules/react/use-memo.html)                                                           | ✅     | `react`    | correctness |
| [void-dom-elements-no-children](https://oxc.rs/docs/guide/usage/linter/rules/react/void-dom-elements-no-children.html)                 | ✅     | `react`    | correctness |
| [void-use-memo](https://oxc.rs/docs/guide/usage/linter/rules/react/void-use-memo.html)                                                 | ✅     | `react`    | correctness |

## react-perf

| Rule                                                                                                                    | Status | Enabled by | Category |
| ----------------------------------------------------------------------------------------------------------------------- | ------ | ---------- | -------- |
| [jsx-no-jsx-as-prop](https://oxc.rs/docs/guide/usage/linter/rules/react_perf/jsx-no-jsx-as-prop.html)                   |        |            | perf     |
| [jsx-no-new-array-as-prop](https://oxc.rs/docs/guide/usage/linter/rules/react_perf/jsx-no-new-array-as-prop.html)       |        |            | perf     |
| [jsx-no-new-function-as-prop](https://oxc.rs/docs/guide/usage/linter/rules/react_perf/jsx-no-new-function-as-prop.html) |        |            | perf     |
| [jsx-no-new-object-as-prop](https://oxc.rs/docs/guide/usage/linter/rules/react_perf/jsx-no-new-object-as-prop.html)     |        |            | perf     |

## typescript

| Rule                                                                                                                                                      | Status | Enabled by   | Category    |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------------ | ----------- |
| [adjacent-overload-signatures](https://oxc.rs/docs/guide/usage/linter/rules/typescript/adjacent-overload-signatures.html)                                 | ✅     | `typescript` | style       |
| [array-type](https://oxc.rs/docs/guide/usage/linter/rules/typescript/array-type.html)                                                                     | ✅     | `typescript` | style       |
| [await-thenable](https://oxc.rs/docs/guide/usage/linter/rules/typescript/await-thenable.html)                                                             | ✅     | `default`    | correctness |
| [ban-ts-comment](https://oxc.rs/docs/guide/usage/linter/rules/typescript/ban-ts-comment.html)                                                             | ✅     | `typescript` | pedantic    |
| [ban-tslint-comment](https://oxc.rs/docs/guide/usage/linter/rules/typescript/ban-tslint-comment.html)                                                     | ✅     | `typescript` | style       |
| [ban-types](https://oxc.rs/docs/guide/usage/linter/rules/typescript/ban-types.html)                                                                       |        |              | pedantic    |
| [class-literal-property-style](https://oxc.rs/docs/guide/usage/linter/rules/typescript/class-literal-property-style.html)                                 | ✅     | `typescript` | style       |
| [consistent-generic-constructors](https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-generic-constructors.html)                           | ✅     | `typescript` | style       |
| [consistent-indexed-object-style](https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-indexed-object-style.html)                           | ✅     | `typescript` | style       |
| [consistent-return](https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-return.html)                                                       | ✅     | `default`    | suspicious  |
| [consistent-type-assertions](https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-type-assertions.html)                                     | ✅     | `typescript` | style       |
| [consistent-type-definitions](https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-type-definitions.html)                                   | ✅     | `typescript` | style       |
| [consistent-type-exports](https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-type-exports.html)                                           |        |              | style       |
| [consistent-type-imports](https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-type-imports.html)                                           |        |              | style       |
| [dot-notation](https://oxc.rs/docs/guide/usage/linter/rules/typescript/dot-notation.html)                                                                 |        |              | style       |
| [explicit-function-return-type](https://oxc.rs/docs/guide/usage/linter/rules/typescript/explicit-function-return-type.html)                               |        |              | restriction |
| [explicit-member-accessibility](https://oxc.rs/docs/guide/usage/linter/rules/typescript/explicit-member-accessibility.html)                               |        |              | restriction |
| [explicit-module-boundary-types](https://oxc.rs/docs/guide/usage/linter/rules/typescript/explicit-module-boundary-types.html)                             |        |              | restriction |
| [method-signature-style](https://oxc.rs/docs/guide/usage/linter/rules/typescript/method-signature-style.html)                                             |        |              | style       |
| [no-array-delete](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-array-delete.html)                                                           | ✅     | `default`    | correctness |
| [no-base-to-string](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-base-to-string.html)                                                       | ✅     | `default`    | correctness |
| [no-confusing-non-null-assertion](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-confusing-non-null-assertion.html)                           | ✅     | `default`    | suspicious  |
| [no-confusing-void-expression](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-confusing-void-expression.html)                                 |        |              | pedantic    |
| [no-deprecated](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-deprecated.html)                                                               |        |              | pedantic    |
| [no-duplicate-enum-values](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-duplicate-enum-values.html)                                         | ✅     | `default`    | correctness |
| [no-duplicate-type-constituents](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-duplicate-type-constituents.html)                             | ✅     | `default`    | correctness |
| [no-dynamic-delete](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-dynamic-delete.html)                                                       |        |              | restriction |
| [no-empty-interface](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-empty-interface.html)                                                     |        |              | style       |
| [no-empty-object-type](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-empty-object-type.html)                                                 | ✅     | `typescript` | restriction |
| [no-explicit-any](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-explicit-any.html)                                                           | ✅     | `typescript` | restriction |
| [no-extra-non-null-assertion](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-extra-non-null-assertion.html)                                   | ✅     | `default`    | correctness |
| [no-extraneous-class](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-extraneous-class.html)                                                   | 🚫     | `typescript` | suspicious  |
| [no-floating-promises](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-floating-promises.html)                                                 | ✅     | `default`    | correctness |
| [no-for-in-array](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-for-in-array.html)                                                           | ✅     | `default`    | correctness |
| [no-generated-empty-object-type](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-generated-empty-object-type.html)                             | ✅     | `default`    | suspicious  |
| [no-implied-eval](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-implied-eval.html)                                                           | ✅     | `default`    | correctness |
| [no-import-type-side-effects](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-import-type-side-effects.html)                                   |        |              | restriction |
| [no-inferrable-types](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-inferrable-types.html)                                                   | ✅     | `typescript` | style       |
| [no-invalid-void-type](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-invalid-void-type.html)                                                 |        |              | restriction |
| [no-meaningless-void-operator](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-meaningless-void-operator.html)                                 | 🚫     | `typescript` | correctness |
| [no-misused-new](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-misused-new.html)                                                             | ✅     | `default`    | correctness |
| [no-misused-promises](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-misused-promises.html)                                                   | ✅     | `typescript` | pedantic    |
| [no-misused-spread](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-misused-spread.html)                                                       | 🚫     | `typescript` | correctness |
| [no-mixed-enums](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-mixed-enums.html)                                                             |        |              | pedantic    |
| [no-namespace](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-namespace.html)                                                                 | ✅     | `typescript` | restriction |
| [no-non-null-asserted-nullish-coalescing](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-non-null-asserted-nullish-coalescing.html)           | ✅     | `default`    | suspicious  |
| [no-non-null-asserted-optional-chain](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-non-null-asserted-optional-chain.html)                   | ✅     | `default`    | correctness |
| [no-non-null-assertion](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-non-null-assertion.html)                                               |        |              | restriction |
| [no-redundant-type-constituents](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-redundant-type-constituents.html)                             | ✅     | `default`    | correctness |
| [no-require-imports](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-require-imports.html)                                                     | ✅     | `typescript` | restriction |
| [no-restricted-types](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-restricted-types.html)                                                   |        |              | restriction |
| [no-this-alias](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-this-alias.html)                                                               | ✅     | `default`    | correctness |
| [no-unnecessary-boolean-literal-compare](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-boolean-literal-compare.html)             | ✅     | `default`    | suspicious  |
| [no-unnecessary-condition](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-condition.html)                                         |        |              | nursery     |
| [no-unnecessary-parameter-property-assignment](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-parameter-property-assignment.html) | 🚫     | `typescript` | correctness |
| [no-unnecessary-qualifier](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-qualifier.html)                                         |        |              | style       |
| [no-unnecessary-template-expression](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-template-expression.html)                     | ✅     | `default`    | suspicious  |
| [no-unnecessary-type-arguments](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-type-arguments.html)                               | ✅     | `default`    | suspicious  |
| [no-unnecessary-type-assertion](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-type-assertion.html)                               | ✅     | `default`    | suspicious  |
| [no-unnecessary-type-constraint](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-type-constraint.html)                             | ✅     | `default`    | suspicious  |
| [no-unnecessary-type-conversion](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-type-conversion.html)                             | ✅     | `default`    | suspicious  |
| [no-unnecessary-type-parameters](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-type-parameters.html)                             | ✅     | `default`    | suspicious  |
| [no-unsafe-argument](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-argument.html)                                                     |        |              | pedantic    |
| [no-unsafe-assignment](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-assignment.html)                                                 |        |              | pedantic    |
| [no-unsafe-call](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-call.html)                                                             |        |              | pedantic    |
| [no-unsafe-class-instance-assignment](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-class-instance-assignment.html)                   | ✅     | `default`    | suspicious  |
| [no-unsafe-declaration-merging](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-declaration-merging.html)                               | ✅     | `default`    | correctness |
| [no-unsafe-enum-assignment](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-enum-assignment.html)                                       | ✅     | `default`    | suspicious  |
| [no-unsafe-enum-comparison](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-enum-comparison.html)                                       | ✅     | `default`    | suspicious  |
| [no-unsafe-function-type](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-function-type.html)                                           | ✅     | `typescript` | pedantic    |
| [no-unsafe-member-access](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-member-access.html)                                           |        |              | pedantic    |
| [no-unsafe-return](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-return.html)                                                         |        |              | pedantic    |
| [no-unsafe-type-assertion](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-type-assertion.html)                                         | ✅     | `default`    | suspicious  |
| [no-unsafe-unary-minus](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-unary-minus.html)                                               | ✅     | `default`    | correctness |
| [no-useless-default-assignment](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-useless-default-assignment.html)                               | 🚫     | `typescript` | correctness |
| [no-useless-empty-export](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-useless-empty-export.html)                                           | 🚫     | `typescript` | correctness |
| [no-var-requires](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-var-requires.html)                                                           |        |              | restriction |
| [no-wrapper-object-types](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-wrapper-object-types.html)                                           | ✅     | `default`    | correctness |
| [non-nullable-type-assertion-style](https://oxc.rs/docs/guide/usage/linter/rules/typescript/non-nullable-type-assertion-style.html)                       |        |              | restriction |
| [only-throw-error](https://oxc.rs/docs/guide/usage/linter/rules/typescript/only-throw-error.html)                                                         |        |              | pedantic    |
| [parameter-properties](https://oxc.rs/docs/guide/usage/linter/rules/typescript/parameter-properties.html)                                                 |        |              | style       |
| [prefer-as-const](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-as-const.html)                                                           | ✅     | `default`    | correctness |
| [prefer-enum-initializers](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-enum-initializers.html)                                         |        |              | pedantic    |
| [prefer-find](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-find.html)                                                                   |        |              | style       |
| [prefer-for-of](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-for-of.html)                                                               | ✅     | `typescript` | style       |
| [prefer-function-type](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-function-type.html)                                                 | ✅     | `typescript` | style       |
| [prefer-includes](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-includes.html)                                                           |        |              | pedantic    |
| [prefer-literal-enum-member](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-literal-enum-member.html)                                     |        |              | restriction |
| [prefer-namespace-keyword](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-namespace-keyword.html)                                         | ✅     | `default`    | correctness |
| [prefer-nullish-coalescing](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-nullish-coalescing.html)                                       |        |              | pedantic    |
| [prefer-optional-chain](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-optional-chain.html)                                               |        |              | nursery     |
| [prefer-promise-reject-errors](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-promise-reject-errors.html)                                 |        |              | pedantic    |
| [prefer-readonly](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-readonly.html)                                                           |        |              | style       |
| [prefer-readonly-parameter-types](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-readonly-parameter-types.html)                           |        |              | pedantic    |
| [prefer-reduce-type-parameter](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-reduce-type-parameter.html)                                 |        |              | style       |
| [prefer-regexp-exec](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-regexp-exec.html)                                                     |        |              | style       |
| [prefer-return-this-type](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-return-this-type.html)                                           |        |              | style       |
| [prefer-string-starts-ends-with](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-string-starts-ends-with.html)                             |        |              | style       |
| [prefer-ts-expect-error](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-ts-expect-error.html)                                             |        |              | pedantic    |
| [promise-function-async](https://oxc.rs/docs/guide/usage/linter/rules/typescript/promise-function-async.html)                                             |        |              | restriction |
| [related-getter-setter-pairs](https://oxc.rs/docs/guide/usage/linter/rules/typescript/related-getter-setter-pairs.html)                                   |        |              | pedantic    |
| [require-array-sort-compare](https://oxc.rs/docs/guide/usage/linter/rules/typescript/require-array-sort-compare.html)                                     | 🚫     | `typescript` | correctness |
| [require-await](https://oxc.rs/docs/guide/usage/linter/rules/typescript/require-await.html)                                                               |        |              | pedantic    |
| [restrict-plus-operands](https://oxc.rs/docs/guide/usage/linter/rules/typescript/restrict-plus-operands.html)                                             |        |              | pedantic    |
| [restrict-template-expressions](https://oxc.rs/docs/guide/usage/linter/rules/typescript/restrict-template-expressions.html)                               | ✅     | `default`    | correctness |
| [return-await](https://oxc.rs/docs/guide/usage/linter/rules/typescript/return-await.html)                                                                 |        |              | pedantic    |
| [strict-boolean-expressions](https://oxc.rs/docs/guide/usage/linter/rules/typescript/strict-boolean-expressions.html)                                     |        |              | pedantic    |
| [strict-void-return](https://oxc.rs/docs/guide/usage/linter/rules/typescript/strict-void-return.html)                                                     |        |              | pedantic    |
| [switch-exhaustiveness-check](https://oxc.rs/docs/guide/usage/linter/rules/typescript/switch-exhaustiveness-check.html)                                   |        |              | pedantic    |
| [triple-slash-reference](https://oxc.rs/docs/guide/usage/linter/rules/typescript/triple-slash-reference.html)                                             | ✅     | `default`    | correctness |
| [unbound-method](https://oxc.rs/docs/guide/usage/linter/rules/typescript/unbound-method.html)                                                             | ✅     | `default`    | correctness |
| [unified-signatures](https://oxc.rs/docs/guide/usage/linter/rules/typescript/unified-signatures.html)                                                     |        |              | style       |
| [use-unknown-in-catch-callback-variable](https://oxc.rs/docs/guide/usage/linter/rules/typescript/use-unknown-in-catch-callback-variable.html)             |        |              | restriction |

## unicorn

| Rule                                                                                                                                         | Status | Enabled by    | Category    |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------------- | ----------- |
| [catch-error-name](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/catch-error-name.html)                                               | ✅     | `default`     | style       |
| [consistent-assert](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/consistent-assert.html)                                             | ✅     | `default`     | pedantic    |
| [consistent-date-clone](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/consistent-date-clone.html)                                     | ✅     | `default`     | style       |
| [consistent-empty-array-spread](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/consistent-empty-array-spread.html)                     | ✅     | `default`     | pedantic    |
| [consistent-existence-index-check](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/consistent-existence-index-check.html)               | ✅     | `default`     | style       |
| [consistent-function-scoping](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/consistent-function-scoping.html)                         | 🚫     | `default`     | suspicious  |
| [consistent-template-literal-escape](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/consistent-template-literal-escape.html)           | ✅     | `default`     | style       |
| [custom-error-definition](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/custom-error-definition.html)                                 | ✅     | `default`     | style       |
| [empty-brace-spaces](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/empty-brace-spaces.html)                                           | ✅     | `default`     | style       |
| [error-message](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/error-message.html)                                                     | ✅     | `default`     | style       |
| [escape-case](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/escape-case.html)                                                         | ✅     | `default`     | pedantic    |
| [explicit-length-check](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/explicit-length-check.html)                                     | 🚫     | `default`     | pedantic    |
| [explicit-timer-delay](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/explicit-timer-delay.html)                                       | ✅     | `default`     | style       |
| [filename-case](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/filename-case.html)                                                     | ✅     | `opinionated` | style       |
| [import-style](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/import-style.html)                                                       |        |               | restriction |
| [max-nested-calls](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/max-nested-calls.html)                                               |        |               | style       |
| [new-for-builtins](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/new-for-builtins.html)                                               | ✅     | `default`     | pedantic    |
| [no-abusive-eslint-disable](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-abusive-eslint-disable.html)                             | 🚫     | `default`     | restriction |
| [no-accessor-recursion](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-accessor-recursion.html)                                     | ✅     | `default`     | suspicious  |
| [no-anonymous-default-export](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-anonymous-default-export.html)                         | ✅     | `default`     | restriction |
| [no-array-callback-reference](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-callback-reference.html)                         | 🚫     | `default`     | pedantic    |
| [no-array-fill-with-reference-type](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-fill-with-reference-type.html)             | ✅     | `default`     | suspicious  |
| [no-array-for-each](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-for-each.html)                                             | ✅     | `opinionated` | restriction |
| [no-array-method-this-argument](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-method-this-argument.html)                     | ✅     | `default`     | style       |
| [no-array-reduce](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-reduce.html)                                                 | 🚫     | `default`     | restriction |
| [no-array-reverse](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-reverse.html)                                               | ✅     | `default`     | suspicious  |
| [no-array-sort](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-sort.html)                                                     | ✅     | `default`     | suspicious  |
| [no-await-expression-member](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-await-expression-member.html)                           | ✅     | `default`     | style       |
| [no-await-in-promise-methods](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-await-in-promise-methods.html)                         | ✅     | `default`     | correctness |
| [no-confusing-array-with](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-confusing-array-with.html)                                 | ✅     | `default`     | suspicious  |
| [no-console-spaces](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-console-spaces.html)                                             | ✅     | `default`     | style       |
| [no-document-cookie](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-document-cookie.html)                                           | ✅     | `default`     | restriction |
| [no-empty-file](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-empty-file.html)                                                     | ✅     | `default`     | correctness |
| [no-hex-escape](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-hex-escape.html)                                                     | ✅     | `default`     | pedantic    |
| [no-immediate-mutation](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-immediate-mutation.html)                                     | ✅     | `default`     | pedantic    |
| [no-instanceof-array](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-instanceof-array.html)                                         |        |               | pedantic    |
| [no-instanceof-builtins](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-instanceof-builtins.html)                                   | ✅     | `default`     | suspicious  |
| [no-invalid-fetch-options](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-invalid-fetch-options.html)                               | ✅     | `default`     | correctness |
| [no-invalid-remove-event-listener](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-invalid-remove-event-listener.html)               | ✅     | `default`     | correctness |
| [no-length-as-slice-end](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-length-as-slice-end.html)                                   |        |               | restriction |
| [no-lonely-if](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-lonely-if.html)                                                       | ✅     | `default`     | pedantic    |
| [no-magic-array-flat-depth](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-magic-array-flat-depth.html)                             | ✅     | `default`     | restriction |
| [no-negated-condition](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-negated-condition.html)                                       |        |               | pedantic    |
| [no-negation-in-equality-check](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-negation-in-equality-check.html)                     | ✅     | `default`     | pedantic    |
| [no-nested-ternary](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-nested-ternary.html)                                             | ✅     | `default`     | style       |
| [no-new-array](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-new-array.html)                                                       | ✅     | `default`     | correctness |
| [no-new-buffer](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-new-buffer.html)                                                     | ✅     | `default`     | pedantic    |
| [no-null](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-null.html)                                                                 | 🚫     | `default`     | style       |
| [no-object-as-default-parameter](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-object-as-default-parameter.html)                   | 🚫     | `default`     | pedantic    |
| [no-process-exit](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-process-exit.html)                                                 | ✅     | `default`     | restriction |
| [no-single-promise-in-promise-methods](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-single-promise-in-promise-methods.html)       | ✅     | `default`     | correctness |
| [no-static-only-class](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-static-only-class.html)                                       | ✅     | `default`     | pedantic    |
| [no-thenable](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-thenable.html)                                                         | ✅     | `default`     | correctness |
| [no-this-assignment](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-this-assignment.html)                                           | ✅     | `default`     | pedantic    |
| [no-typeof-undefined](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-typeof-undefined.html)                                         | ✅     | `default`     | pedantic    |
| [no-unnecessary-array-flat-depth](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-unnecessary-array-flat-depth.html)                 | ✅     | `default`     | pedantic    |
| [no-unnecessary-array-splice-count](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-unnecessary-array-splice-count.html)             | ✅     | `default`     | pedantic    |
| [no-unnecessary-await](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-unnecessary-await.html)                                       | ✅     | `default`     | correctness |
| [no-unnecessary-slice-end](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-unnecessary-slice-end.html)                               | ✅     | `default`     | pedantic    |
| [no-unreadable-array-destructuring](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-unreadable-array-destructuring.html)             | ✅     | `default`     | style       |
| [no-unreadable-iife](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-unreadable-iife.html)                                           | ✅     | `default`     | pedantic    |
| [no-useless-collection-argument](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-collection-argument.html)                   | ✅     | `default`     | style       |
| [no-useless-error-capture-stack-trace](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-error-capture-stack-trace.html)       | ✅     | `default`     | suspicious  |
| [no-useless-fallback-in-spread](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-fallback-in-spread.html)                     | ✅     | `default`     | correctness |
| [no-useless-iterator-to-array](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-iterator-to-array.html)                       | ✅     | `default`     | nursery     |
| [no-useless-length-check](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-length-check.html)                                 | ✅     | `default`     | correctness |
| [no-useless-promise-resolve-reject](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-promise-resolve-reject.html)             | ✅     | `default`     | pedantic    |
| [no-useless-spread](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-spread.html)                                             | ✅     | `default`     | correctness |
| [no-useless-switch-case](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-switch-case.html)                                   | ✅     | `default`     | pedantic    |
| [no-useless-undefined](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-undefined.html)                                       | ✅     | `opinionated` | pedantic    |
| [no-zero-fractions](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-zero-fractions.html)                                             | ✅     | `default`     | style       |
| [number-literal-case](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/number-literal-case.html)                                         | ✅     | `default`     | style       |
| [numeric-separators-style](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/numeric-separators-style.html)                               | ✅     | `default`     | style       |
| [prefer-add-event-listener](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-add-event-listener.html)                             | ✅     | `default`     | suspicious  |
| [prefer-array-find](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-array-find.html)                                             | ✅     | `default`     | perf        |
| [prefer-array-flat](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-array-flat.html)                                             | ✅     | `default`     | pedantic    |
| [prefer-array-flat-map](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-array-flat-map.html)                                     | ✅     | `default`     | perf        |
| [prefer-array-index-of](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-array-index-of.html)                                     | ✅     | `default`     | style       |
| [prefer-array-some](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-array-some.html)                                             | ✅     | `default`     | pedantic    |
| [prefer-at](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-at.html)                                                             | ✅     | `default`     | pedantic    |
| [prefer-bigint-literals](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-bigint-literals.html)                                   | ✅     | `default`     | style       |
| [prefer-blob-reading-methods](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-blob-reading-methods.html)                         | ✅     | `default`     | pedantic    |
| [prefer-class-fields](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-class-fields.html)                                         | ✅     | `default`     | style       |
| [prefer-classlist-toggle](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-classlist-toggle.html)                                 | ✅     | `default`     | style       |
| [prefer-code-point](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-code-point.html)                                             | ✅     | `default`     | pedantic    |
| [prefer-date-now](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-date-now.html)                                                 | ✅     | `default`     | pedantic    |
| [prefer-default-parameters](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-default-parameters.html)                             | ✅     | `default`     | style       |
| [prefer-dom-node-append](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-dom-node-append.html)                                   | ✅     | `default`     | pedantic    |
| [prefer-dom-node-dataset](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-dom-node-dataset.html)                                 | 🚫     | `default`     | pedantic    |
| [prefer-dom-node-remove](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-dom-node-remove.html)                                   | ✅     | `default`     | pedantic    |
| [prefer-dom-node-text-content](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-dom-node-text-content.html)                       | ✅     | `default`     | style       |
| [prefer-event-target](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-event-target.html)                                         | ✅     | `default`     | pedantic    |
| [prefer-export-from](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-export-from.html)                                           | ✅     | `default`     | style       |
| [prefer-global-this](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-global-this.html)                                           | 🚫     | `default`     | style       |
| [prefer-import-meta-properties](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-import-meta-properties.html)                     | ✅     | `default`     | pedantic    |
| [prefer-includes](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-includes.html)                                                 | ✅     | `default`     | style       |
| [prefer-keyboard-event-key](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-keyboard-event-key.html)                             | ✅     | `default`     | style       |
| [prefer-logical-operator-over-ternary](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-logical-operator-over-ternary.html)       | ✅     | `default`     | style       |
| [prefer-math-min-max](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-math-min-max.html)                                         | ✅     | `default`     | pedantic    |
| [prefer-math-trunc](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-math-trunc.html)                                             | ✅     | `default`     | pedantic    |
| [prefer-modern-dom-apis](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-modern-dom-apis.html)                                   | ✅     | `default`     | style       |
| [prefer-modern-math-apis](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-modern-math-apis.html)                                 | ✅     | `default`     | restriction |
| [prefer-module](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-module.html)                                                     | ✅     | `default`     | restriction |
| [prefer-native-coercion-functions](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-native-coercion-functions.html)               | ✅     | `default`     | pedantic    |
| [prefer-negative-index](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-negative-index.html)                                     | ✅     | `default`     | style       |
| [prefer-node-protocol](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-node-protocol.html)                                       | ✅     | `default`     | restriction |
| [prefer-number-coercion](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-number-coercion.html)                                   |        |               | pedantic    |
| [prefer-number-properties](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-number-properties.html)                               | ✅     | `default`     | restriction |
| [prefer-object-from-entries](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-object-from-entries.html)                           | ✅     | `default`     | style       |
| [prefer-optional-catch-binding](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-optional-catch-binding.html)                     | ✅     | `default`     | style       |
| [prefer-prototype-methods](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-prototype-methods.html)                               | ✅     | `default`     | pedantic    |
| [prefer-query-selector](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-query-selector.html)                                     | ✅     | `default`     | pedantic    |
| [prefer-reflect-apply](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-reflect-apply.html)                                       | ✅     | `default`     | style       |
| [prefer-regexp-test](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-regexp-test.html)                                           | ✅     | `default`     | pedantic    |
| [prefer-response-static-json](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-response-static-json.html)                         | ✅     | `default`     | style       |
| [prefer-set-has](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-set-has.html)                                                   | ✅     | `default`     | perf        |
| [prefer-set-size](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-set-size.html)                                                 | ✅     | `default`     | correctness |
| [prefer-single-call](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-single-call.html)                                           | ✅     | `default`     | pedantic    |
| [prefer-spread](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-spread.html)                                                     | ✅     | `default`     | style       |
| [prefer-string-raw](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-string-raw.html)                                             | ✅     | `default`     | style       |
| [prefer-string-replace-all](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-string-replace-all.html)                             | ✅     | `default`     | pedantic    |
| [prefer-string-slice](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-string-slice.html)                                         | ✅     | `default`     | pedantic    |
| [prefer-string-starts-ends-with](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-string-starts-ends-with.html)                   | ✅     | `default`     | correctness |
| [prefer-string-trim-start-end](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-string-trim-start-end.html)                       | ✅     | `default`     | style       |
| [prefer-structured-clone](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-structured-clone.html)                                 | ✅     | `default`     | style       |
| [prefer-ternary](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-ternary.html)                                                   | ✅     | `default`     | style       |
| [prefer-top-level-await](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-top-level-await.html)                                   | ✅     | `default`     | pedantic    |
| [prefer-type-error](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-type-error.html)                                             | ✅     | `default`     | pedantic    |
| [relative-url-style](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/relative-url-style.html)                                           | ✅     | `default`     | style       |
| [require-array-join-separator](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/require-array-join-separator.html)                       | ✅     | `default`     | style       |
| [require-module-attributes](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/require-module-attributes.html)                             | ✅     | `default`     | style       |
| [require-module-specifiers](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/require-module-specifiers.html)                             | ✅     | `default`     | suspicious  |
| [require-number-to-fixed-digits-argument](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/require-number-to-fixed-digits-argument.html) | ✅     | `default`     | pedantic    |
| [require-post-message-target-origin](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/require-post-message-target-origin.html)           | 🚫     | `default`     | suspicious  |
| [switch-case-braces](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/switch-case-braces.html)                                           | ✅     | `default`     | style       |
| [switch-case-break-position](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/switch-case-break-position.html)                           | ✅     | `default`     | style       |
| [text-encoding-identifier-case](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/text-encoding-identifier-case.html)                     | ✅     | `default`     | style       |
| [throw-new-error](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/throw-new-error.html)                                                 | ✅     | `default`     | style       |

## vitest

| Rule                                                                                                                                                                | Status | Enabled by             | Category    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ---------------------- | ----------- |
| [consistent-each-for](https://oxc.rs/docs/guide/usage/linter/rules/vitest/consistent-each-for.html)                                                                 |        |                        | style       |
| [consistent-test-filename](https://oxc.rs/docs/guide/usage/linter/rules/vitest/consistent-test-filename.html)                                                       |        |                        | style       |
| [consistent-test-it](https://oxc.rs/docs/guide/usage/linter/rules/vitest/consistent-test-it.html)                                                                   |        |                        | style       |
| [consistent-vitest-vi](https://oxc.rs/docs/guide/usage/linter/rules/vitest/consistent-vitest-vi.html)                                                               |        |                        | style       |
| [expect-expect](https://oxc.rs/docs/guide/usage/linter/rules/vitest/expect-expect.html)                                                                             | ✅     | `vitest`               | correctness |
| [hoisted-apis-on-top](https://oxc.rs/docs/guide/usage/linter/rules/vitest/hoisted-apis-on-top.html)                                                                 | ✅     | `vitest`               | correctness |
| [max-expects](https://oxc.rs/docs/guide/usage/linter/rules/vitest/max-expects.html)                                                                                 |        |                        | style       |
| [max-nested-describe](https://oxc.rs/docs/guide/usage/linter/rules/vitest/max-nested-describe.html)                                                                 |        |                        | style       |
| [no-alias-methods](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-alias-methods.html)                                                                       |        |                        | style       |
| [no-commented-out-tests](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-commented-out-tests.html)                                                           | ✅     | `vitest`               | suspicious  |
| [no-conditional-expect](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-conditional-expect.html)                                                             | ✅     | `vitest`               | correctness |
| [no-conditional-in-test](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-conditional-in-test.html)                                                           |        |                        | pedantic    |
| [no-conditional-tests](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-conditional-tests.html)                                                               | ✅     | `vitest`               | correctness |
| [no-disabled-tests](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-disabled-tests.html)                                                                     | ✅     | `vitest`               | correctness |
| [no-duplicate-hooks](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-duplicate-hooks.html)                                                                   |        |                        | style       |
| [no-focused-tests](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-focused-tests.html)                                                                       | ✅     | `vitest`               | correctness |
| [no-hooks](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-hooks.html)                                                                                       |        |                        | style       |
| [no-identical-title](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-identical-title.html)                                                                   |        |                        | style       |
| [no-import-node-test](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-import-node-test.html)                                                                 |        |                        | style       |
| [no-importing-vitest-globals](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-importing-vitest-globals.html)                                                 |        |                        | style       |
| [no-interpolation-in-snapshots](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-interpolation-in-snapshots.html)                                             |        |                        | style       |
| [no-large-snapshots](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-large-snapshots.html)                                                                   |        |                        | style       |
| [no-mocks-import](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-mocks-import.html)                                                                         |        |                        | style       |
| [no-restricted-matchers](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-restricted-matchers.html)                                                           |        |                        | style       |
| [no-restricted-vi-methods](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-restricted-vi-methods.html)                                                       |        |                        | style       |
| [no-standalone-expect](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-standalone-expect.html)                                                               | ✅     | `vitest`               | correctness |
| [no-test-prefixes](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-test-prefixes.html)                                                                       |        |                        | style       |
| [no-test-return-statement](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-test-return-statement.html)                                                       |        |                        | style       |
| [no-unneeded-async-expect-function](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-unneeded-async-expect-function.html)                                     |        |                        | style       |
| [padding-around-after-all-blocks](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-after-all-blocks.html)                                         |        |                        | style       |
| [padding-around-after-each-blocks](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-after-each-blocks.html)                                       |        |                        | style       |
| [padding-around-all](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-all.html)                                                                   |        |                        | style       |
| [padding-around-before-all-blocks](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-before-all-blocks.html)                                       |        |                        | style       |
| [padding-around-before-each-blocks](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-before-each-blocks.html)                                     |        |                        | style       |
| [padding-around-describe-blocks](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-describe-blocks.html)                                           |        |                        | style       |
| [padding-around-expect-groups](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-expect-groups.html)                                               |        |                        | style       |
| [padding-around-test-blocks](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-test-blocks.html)                                                   | ✅     | `opinionated + vitest` | style       |
| [prefer-called-exactly-once-with](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-called-exactly-once-with.html)                                         |        |                        | style       |
| [prefer-called-once](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-called-once.html)                                                                   |        |                        | style       |
| [prefer-called-times](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-called-times.html)                                                                 |        |                        | style       |
| [prefer-called-with](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-called-with.html)                                                                   |        |                        | style       |
| [prefer-comparison-matcher](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-comparison-matcher.html)                                                     |        |                        | style       |
| [prefer-describe-function-title](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-describe-function-title.html)                                           |        |                        | style       |
| [prefer-each](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-each.html)                                                                                 |        |                        | style       |
| [prefer-equality-matcher](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-equality-matcher.html)                                                         |        |                        | style       |
| [prefer-expect-assertions](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-expect-assertions.html)                                                       |        |                        | style       |
| [prefer-expect-resolves](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-expect-resolves.html)                                                           |        |                        | style       |
| [prefer-expect-type-of](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-expect-type-of.html)                                                             |        |                        | style       |
| [prefer-hooks-in-order](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-hooks-in-order.html)                                                             |        |                        | style       |
| [prefer-hooks-on-top](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-hooks-on-top.html)                                                                 |        |                        | style       |
| [prefer-import-in-mock](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-import-in-mock.html)                                                             |        |                        | style       |
| [prefer-importing-vitest-globals](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-importing-vitest-globals.html)                                         |        |                        | style       |
| [prefer-lowercase-title](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-lowercase-title.html)                                                           |        |                        | style       |
| [prefer-mock-promise-shorthand](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-mock-promise-shorthand.html)                                             |        |                        | style       |
| [prefer-mock-return-shorthand](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-mock-return-shorthand.html)                                               |        |                        | style       |
| [prefer-snapshot-hint](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-snapshot-hint.html)                                                               | ✅     | `vitest`               | correctness |
| [prefer-spy-on](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-spy-on.html)                                                                             |        |                        | style       |
| [prefer-strict-boolean-matchers](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-strict-boolean-matchers.html)                                           |        |                        | style       |
| [prefer-strict-equal](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-strict-equal.html)                                                                 |        |                        | style       |
| [prefer-to-be](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-to-be.html)                                                                               |        |                        | style       |
| [prefer-to-be-falsy](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-to-be-falsy.html)                                                                   |        |                        | style       |
| [prefer-to-be-object](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-to-be-object.html)                                                                 |        |                        | style       |
| [prefer-to-be-truthy](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-to-be-truthy.html)                                                                 |        |                        | style       |
| [prefer-to-contain](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-to-contain.html)                                                                     |        |                        | style       |
| [prefer-to-have-been-called-times](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-to-have-been-called-times.html)                                       |        |                        | style       |
| [prefer-to-have-length](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-to-have-length.html)                                                             |        |                        | style       |
| [prefer-todo](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-todo.html)                                                                                 |        |                        | style       |
| [require-awaited-expect-poll](https://oxc.rs/docs/guide/usage/linter/rules/vitest/require-awaited-expect-poll.html)                                                 | ✅     | `vitest`               | correctness |
| [require-hook](https://oxc.rs/docs/guide/usage/linter/rules/vitest/require-hook.html)                                                                               |        |                        | style       |
| [require-local-test-context-for-concurrent-snapshots](https://oxc.rs/docs/guide/usage/linter/rules/vitest/require-local-test-context-for-concurrent-snapshots.html) | ✅     | `vitest`               | correctness |
| [require-mock-type-parameters](https://oxc.rs/docs/guide/usage/linter/rules/vitest/require-mock-type-parameters.html)                                               | ✅     | `vitest`               | correctness |
| [require-test-timeout](https://oxc.rs/docs/guide/usage/linter/rules/vitest/require-test-timeout.html)                                                               |        |                        | restriction |
| [require-to-throw-message](https://oxc.rs/docs/guide/usage/linter/rules/vitest/require-to-throw-message.html)                                                       | ✅     | `vitest`               | correctness |
| [require-top-level-describe](https://oxc.rs/docs/guide/usage/linter/rules/vitest/require-top-level-describe.html)                                                   |        |                        | style       |
| [valid-describe-callback](https://oxc.rs/docs/guide/usage/linter/rules/vitest/valid-describe-callback.html)                                                         | ✅     | `vitest`               | correctness |
| [valid-expect](https://oxc.rs/docs/guide/usage/linter/rules/vitest/valid-expect.html)                                                                               | ✅     | `vitest`               | correctness |
| [valid-expect-in-promise](https://oxc.rs/docs/guide/usage/linter/rules/vitest/valid-expect-in-promise.html)                                                         | ✅     | `vitest`               | correctness |
| [valid-title](https://oxc.rs/docs/guide/usage/linter/rules/vitest/valid-title.html)                                                                                 | ✅     | `vitest`               | correctness |
| [warn-todo](https://oxc.rs/docs/guide/usage/linter/rules/vitest/warn-todo.html)                                                                                     | ✅     | `vitest`               | correctness |

## vue

| Rule                                                                                                                                   | Status | Enabled by | Category    |
| -------------------------------------------------------------------------------------------------------------------------------------- | ------ | ---------- | ----------- |
| [component-definition-name-casing](https://oxc.rs/docs/guide/usage/linter/rules/vue/component-definition-name-casing.html)             |        |            | style       |
| [define-emits-declaration](https://oxc.rs/docs/guide/usage/linter/rules/vue/define-emits-declaration.html)                             |        |            | style       |
| [define-props-declaration](https://oxc.rs/docs/guide/usage/linter/rules/vue/define-props-declaration.html)                             | ✅     | `vue`      | style       |
| [define-props-destructuring](https://oxc.rs/docs/guide/usage/linter/rules/vue/define-props-destructuring.html)                         |        |            | style       |
| [max-props](https://oxc.rs/docs/guide/usage/linter/rules/vue/max-props.html)                                                           |        |            | restriction |
| [next-tick-style](https://oxc.rs/docs/guide/usage/linter/rules/vue/next-tick-style.html)                                               | ✅     | `vue`      | style       |
| [no-arrow-functions-in-watch](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-arrow-functions-in-watch.html)                       | ✅     | `vue`      | correctness |
| [no-async-in-computed-properties](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-async-in-computed-properties.html)               | ✅     | `vue`      | correctness |
| [no-computed-properties-in-data](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-computed-properties-in-data.html)                 | ✅     | `vue`      | correctness |
| [no-deprecated-data-object-declaration](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-deprecated-data-object-declaration.html)   | ✅     | `vue`      | correctness |
| [no-deprecated-delete-set](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-deprecated-delete-set.html)                             | ✅     | `vue`      | correctness |
| [no-deprecated-destroyed-lifecycle](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-deprecated-destroyed-lifecycle.html)           | ✅     | `vue`      | correctness |
| [no-deprecated-events-api](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-deprecated-events-api.html)                             | ✅     | `vue`      | correctness |
| [no-deprecated-model-definition](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-deprecated-model-definition.html)                 | ✅     | `vue`      | correctness |
| [no-deprecated-props-default-this](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-deprecated-props-default-this.html)             | ✅     | `vue`      | correctness |
| [no-deprecated-vue-config-keycodes](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-deprecated-vue-config-keycodes.html)           | ✅     | `vue`      | correctness |
| [no-dupe-keys](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-dupe-keys.html)                                                     | ✅     | `vue`      | correctness |
| [no-export-in-script-setup](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-export-in-script-setup.html)                           | ✅     | `vue`      | correctness |
| [no-expose-after-await](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-expose-after-await.html)                                   | ✅     | `vue`      | correctness |
| [no-import-compiler-macros](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-import-compiler-macros.html)                           | ✅     | `vue`      | restriction |
| [no-lifecycle-after-await](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-lifecycle-after-await.html)                             | ✅     | `vue`      | correctness |
| [no-multiple-slot-args](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-multiple-slot-args.html)                                   | ⚠️     | `vue`      | restriction |
| [no-required-prop-with-default](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-required-prop-with-default.html)                   | ⚠️     | `vue`      | suspicious  |
| [no-reserved-component-names](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-reserved-component-names.html)                       | ✅     | `vue`      | correctness |
| [no-reserved-keys](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-reserved-keys.html)                                             | ✅     | `vue`      | correctness |
| [no-reserved-props](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-reserved-props.html)                                           | ✅     | `vue`      | correctness |
| [no-shared-component-data](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-shared-component-data.html)                             | ✅     | `vue`      | correctness |
| [no-side-effects-in-computed-properties](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-side-effects-in-computed-properties.html) | ✅     | `vue`      | correctness |
| [no-this-in-before-route-enter](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-this-in-before-route-enter.html)                   | ✅     | `vue`      | correctness |
| [no-watch-after-await](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-watch-after-await.html)                                     | ✅     | `vue`      | correctness |
| [prefer-import-from-vue](https://oxc.rs/docs/guide/usage/linter/rules/vue/prefer-import-from-vue.html)                                 | ✅     | `vue`      | correctness |
| [prop-name-casing](https://oxc.rs/docs/guide/usage/linter/rules/vue/prop-name-casing.html)                                             | ⚠️     | `vue`      | style       |
| [require-default-export](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-default-export.html)                                 | ✅     | `vue`      | suspicious  |
| [require-default-prop](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-default-prop.html)                                     |        |            | style       |
| [require-direct-export](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-direct-export.html)                                   |        |            | style       |
| [require-prop-type-constructor](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-prop-type-constructor.html)                   | ✅     | `vue`      | correctness |
| [require-prop-types](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-prop-types.html)                                         | ⚠️     | `vue`      | style       |
| [require-render-return](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-render-return.html)                                   | ✅     | `vue`      | correctness |
| [require-slots-as-functions](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-slots-as-functions.html)                         | ✅     | `vue`      | correctness |
| [require-typed-ref](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-typed-ref.html)                                           |        |            | style       |
| [return-in-computed-property](https://oxc.rs/docs/guide/usage/linter/rules/vue/return-in-computed-property.html)                       | ✅     | `vue`      | correctness |
| [return-in-emits-validator](https://oxc.rs/docs/guide/usage/linter/rules/vue/return-in-emits-validator.html)                           | ✅     | `vue`      | correctness |
| [valid-define-emits](https://oxc.rs/docs/guide/usage/linter/rules/vue/valid-define-emits.html)                                         | ✅     | `vue`      | correctness |
| [valid-define-options](https://oxc.rs/docs/guide/usage/linter/rules/vue/valid-define-options.html)                                     | ✅     | `vue`      | correctness |
| [valid-define-props](https://oxc.rs/docs/guide/usage/linter/rules/vue/valid-define-props.html)                                         | ✅     | `vue`      | correctness |
| [valid-next-tick](https://oxc.rs/docs/guide/usage/linter/rules/vue/valid-next-tick.html)                                               | ✅     | `vue`      | correctness |

## @tanstack/query

| Rule                          | Status | Enabled by | Category  |
| ----------------------------- | ------ | ---------- | --------- |
| exhaustive-deps               | ✅     | `query`    | JS plugin |
| infinite-query-property-order | ✅     | `query`    | JS plugin |
| mutation-property-order       | ✅     | `query`    | JS plugin |
| no-rest-destructuring         | ⚠️     | `query`    | JS plugin |
| no-unstable-deps              | ✅     | `query`    | JS plugin |
| no-void-query-fn              | ✅     | `query`    | JS plugin |
| stable-query-client           | ✅     | `query`    | JS plugin |

## de-morgan

| Rule                   | Status | Enabled by | Category  |
| ---------------------- | ------ | ---------- | --------- |
| no-negated-conjunction | ✅     | `default`  | JS plugin |
| no-negated-disjunction | ✅     | `default`  | JS plugin |

## e18e

| Rule                          | Status | Enabled by | Category  |
| ----------------------------- | ------ | ---------- | --------- |
| ban-dependencies              | ✅     | `default`  | JS plugin |
| prefer-array-at               | ✅     | `default`  | JS plugin |
| prefer-array-fill             | ✅     | `default`  | JS plugin |
| prefer-array-from-map         | ✅     | `default`  | JS plugin |
| prefer-array-some             | ✅     | `default`  | JS plugin |
| prefer-array-to-reversed      | ✅     | `default`  | JS plugin |
| prefer-array-to-sorted        | ✅     | `default`  | JS plugin |
| prefer-array-to-spliced       | ✅     | `default`  | JS plugin |
| prefer-date-now               | ✅     | `default`  | JS plugin |
| prefer-includes               | ✅     | `default`  | JS plugin |
| prefer-nullish-coalescing     | ✅     | `default`  | JS plugin |
| prefer-object-has-own         | ✅     | `default`  | JS plugin |
| prefer-regex-test             | ✅     | `default`  | JS plugin |
| prefer-slice-over-split-index | ✅     | `default`  | JS plugin |
| prefer-spread-syntax          | ✅     | `default`  | JS plugin |
| prefer-static-regex           | ✅     | `default`  | JS plugin |
| prefer-string-fromcharcode    | ✅     | `default`  | JS plugin |
| prefer-throw-if-no-entry      | ✅     | `default`  | JS plugin |
| prefer-timer-args             | ✅     | `default`  | JS plugin |
| prefer-url-canparse           | ✅     | `default`  | JS plugin |

## perfectionist

| Rule               | Status | Enabled by      | Category  |
| ------------------ | ------ | --------------- | --------- |
| sort-exports       | ✅     | `perfectionist` | JS plugin |
| sort-named-exports | ✅     | `perfectionist` | JS plugin |
| sort-named-imports | ✅     | `perfectionist` | JS plugin |

## vuejs-accessibility

| Rule                           | Status | Enabled by | Category  |
| ------------------------------ | ------ | ---------- | --------- |
| alt-text                       | ✅     | `vue.a11y` | JS plugin |
| anchor-has-content             | ✅     | `vue.a11y` | JS plugin |
| aria-props                     | ✅     | `vue.a11y` | JS plugin |
| aria-role                      | ✅     | `vue.a11y` | JS plugin |
| aria-unsupported-elements      | ✅     | `vue.a11y` | JS plugin |
| click-events-have-key-events   | ✅     | `vue.a11y` | JS plugin |
| form-control-has-label         | ✅     | `vue.a11y` | JS plugin |
| heading-has-content            | ✅     | `vue.a11y` | JS plugin |
| iframe-has-title               | ✅     | `vue.a11y` | JS plugin |
| interactive-supports-focus     | ✅     | `vue.a11y` | JS plugin |
| label-has-for                  | ✅     | `vue.a11y` | JS plugin |
| media-has-caption              | ✅     | `vue.a11y` | JS plugin |
| mouse-events-have-key-events   | ✅     | `vue.a11y` | JS plugin |
| no-access-key                  | ✅     | `vue.a11y` | JS plugin |
| no-autofocus                   | ✅     | `vue.a11y` | JS plugin |
| no-distracting-elements        | ✅     | `vue.a11y` | JS plugin |
| no-redundant-roles             | ✅     | `vue.a11y` | JS plugin |
| no-static-element-interactions | ✅     | `vue.a11y` | JS plugin |
| role-has-required-aria-props   | ✅     | `vue.a11y` | JS plugin |
| tabindex-no-positive           | ⚠️     | `vue.a11y` | JS plugin |
