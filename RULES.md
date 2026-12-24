# Rules

Every rule this config can enable, with its status and the option that turns
it on. Generated from `src/oxlint/configs` by `pnpm build`.

- **Status**: `error` or `warn` means the rule is on. `off` means it is
  turned off on purpose. — means oxlint has the rule, but this config doesn't
  turn it on.
- **Enabled by**: the option that sets this status. `default` means no
  option is needed.
- A rule that differs between files shows its strictest status: `error` in
  `.ts` files and `off` in tests shows `error`.
- Plugins this config never enables are left out: `jest`, `jsdoc`, `jsx-a11y`.
- In the summary, **Not enabled** counts the rules marked —. For JS plugins it
  is `?`: oxlint can't list all their rules, only the ones this config sets.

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

| Rule                                                                                                                          | Status  | Enabled by   | Category    |
| ----------------------------------------------------------------------------------------------------------------------------- | ------- | ------------ | ----------- |
| [`accessor-pairs`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/accessor-pairs.html)                                   | `error` | `default`    | pedantic    |
| [`array-callback-return`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/array-callback-return.html)                     | `error` | `default`    | pedantic    |
| [`arrow-body-style`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/arrow-body-style.html)                               | —       |              | style       |
| [`block-scoped-var`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/block-scoped-var.html)                               | `error` | `default`    | suspicious  |
| [`capitalized-comments`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/capitalized-comments.html)                       | —       |              | style       |
| [`class-methods-use-this`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/class-methods-use-this.html)                   | `error` | `default`    | restriction |
| [`complexity`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/complexity.html)                                           | —       |              | restriction |
| [`constructor-super`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/constructor-super.html)                             | `error` | `default`    | correctness |
| [`curly`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/curly.html)                                                     | `error` | `default`    | style       |
| [`default-case`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/default-case.html)                                       | —       |              | restriction |
| [`default-case-last`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/default-case-last.html)                             | `error` | `default`    | style       |
| [`default-param-last`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/default-param-last.html)                           | `error` | `default`    | style       |
| [`eqeqeq`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/eqeqeq.html)                                                   | `error` | `default`    | pedantic    |
| [`for-direction`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/for-direction.html)                                     | `error` | `default`    | correctness |
| [`func-name-matching`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/func-name-matching.html)                           | `error` | `default`    | style       |
| [`func-names`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/func-names.html)                                           | —       |              | style       |
| [`func-style`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/func-style.html)                                           | —       |              | style       |
| [`getter-return`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/getter-return.html)                                     | `error` | `default`    | correctness |
| [`grouped-accessor-pairs`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/grouped-accessor-pairs.html)                   | `error` | `default`    | style       |
| [`guard-for-in`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/guard-for-in.html)                                       | `error` | `default`    | style       |
| [`id-denylist`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/id-denylist.html)                                         | `error` | `default`    | style       |
| [`id-length`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/id-length.html)                                             | —       |              | style       |
| [`id-match`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/id-match.html)                                               | —       |              | style       |
| [`init-declarations`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/init-declarations.html)                             | `error` | `default`    | style       |
| [`logical-assignment-operators`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/logical-assignment-operators.html)       | —       |              | style       |
| [`max-classes-per-file`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-classes-per-file.html)                       | `error` | `default`    | pedantic    |
| [`max-depth`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-depth.html)                                             | `error` | `default`    | pedantic    |
| [`max-lines`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-lines.html)                                             | —       |              | pedantic    |
| [`max-lines-per-function`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-lines-per-function.html)                   | —       |              | pedantic    |
| [`max-nested-callbacks`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-nested-callbacks.html)                       | `error` | `default`    | pedantic    |
| [`max-params`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-params.html)                                           | —       |              | style       |
| [`max-statements`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/max-statements.html)                                   | —       |              | style       |
| [`new-cap`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/new-cap.html)                                                 | `error` | `default`    | style       |
| [`no-alert`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-alert.html)                                               | —       |              | restriction |
| [`no-array-constructor`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-array-constructor.html)                       | `error` | `default`    | pedantic    |
| [`no-async-promise-executor`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-async-promise-executor.html)             | `error` | `default`    | correctness |
| [`no-await-in-loop`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-await-in-loop.html)                               | —       |              | perf        |
| [`no-bitwise`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-bitwise.html)                                           | `error` | `default`    | restriction |
| [`no-caller`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-caller.html)                                             | `error` | `default`    | correctness |
| [`no-case-declarations`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-case-declarations.html)                       | `error` | `default`    | pedantic    |
| [`no-class-assign`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-class-assign.html)                                 | `error` | `default`    | correctness |
| [`no-compare-neg-zero`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-compare-neg-zero.html)                         | `error` | `default`    | correctness |
| [`no-cond-assign`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-cond-assign.html)                                   | `error` | `default`    | correctness |
| [`no-console`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-console.html)                                           | `error` | `default`    | restriction |
| [`no-const-assign`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-const-assign.html)                                 | `error` | `default`    | correctness |
| [`no-constant-binary-expression`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-constant-binary-expression.html)     | `error` | `default`    | correctness |
| [`no-constant-condition`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-constant-condition.html)                     | `error` | `default`    | correctness |
| [`no-constructor-return`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-constructor-return.html)                     | `error` | `default`    | pedantic    |
| [`no-continue`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-continue.html)                                         | —       |              | style       |
| [`no-control-regex`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-control-regex.html)                               | `error` | `default`    | correctness |
| [`no-debugger`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-debugger.html)                                         | `error` | `default`    | correctness |
| [`no-delete-var`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-delete-var.html)                                     | `error` | `default`    | correctness |
| [`no-div-regex`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-div-regex.html)                                       | `error` | `default`    | restriction |
| [`no-dupe-class-members`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-dupe-class-members.html)                     | `error` | `default`    | correctness |
| [`no-dupe-else-if`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-dupe-else-if.html)                                 | `error` | `default`    | correctness |
| [`no-dupe-keys`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-dupe-keys.html)                                       | `error` | `default`    | correctness |
| [`no-duplicate-case`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-duplicate-case.html)                             | `error` | `default`    | correctness |
| [`no-duplicate-imports`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-duplicate-imports.html)                       | —       |              | style       |
| [`no-else-return`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-else-return.html)                                   | —       |              | pedantic    |
| [`no-empty`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-empty.html)                                               | `error` | `default`    | restriction |
| [`no-empty-character-class`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-empty-character-class.html)               | `error` | `default`    | correctness |
| [`no-empty-function`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-empty-function.html)                             | `error` | `default`    | restriction |
| [`no-empty-pattern`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-empty-pattern.html)                               | `error` | `default`    | correctness |
| [`no-empty-static-block`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-empty-static-block.html)                     | `error` | `default`    | correctness |
| [`no-eq-null`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-eq-null.html)                                           | `error` | `default`    | restriction |
| [`no-eval`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-eval.html)                                                 | `error` | `default`    | correctness |
| [`no-ex-assign`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-ex-assign.html)                                       | `error` | `default`    | correctness |
| [`no-extend-native`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-extend-native.html)                               | `error` | `default`    | suspicious  |
| [`no-extra-bind`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-extra-bind.html)                                     | `error` | `default`    | suspicious  |
| [`no-extra-boolean-cast`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-extra-boolean-cast.html)                     | `error` | `default`    | correctness |
| [`no-extra-label`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-extra-label.html)                                   | `error` | `default`    | style       |
| [`no-fallthrough`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-fallthrough.html)                                   | `error` | `default`    | pedantic    |
| [`no-func-assign`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-func-assign.html)                                   | `error` | `default`    | correctness |
| [`no-global-assign`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-global-assign.html)                               | `error` | `default`    | correctness |
| [`no-implicit-coercion`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-implicit-coercion.html)                       | —       |              | style       |
| [`no-implicit-globals`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-implicit-globals.html)                         | —       |              | restriction |
| [`no-implied-eval`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-implied-eval.html)                                 | `error` | `default`    | suspicious  |
| [`no-import-assign`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-import-assign.html)                               | `error` | `default`    | correctness |
| [`no-inline-comments`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-inline-comments.html)                           | —       |              | pedantic    |
| [`no-inner-declarations`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-inner-declarations.html)                     | `error` | `default`    | pedantic    |
| [`no-invalid-regexp`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-invalid-regexp.html)                             | `error` | `default`    | correctness |
| [`no-irregular-whitespace`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-irregular-whitespace.html)                 | `off`   | `default`    | correctness |
| [`no-iterator`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-iterator.html)                                         | `error` | `default`    | correctness |
| [`no-label-var`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-label-var.html)                                       | `error` | `default`    | style       |
| [`no-labels`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-labels.html)                                             | `error` | `default`    | style       |
| [`no-lone-blocks`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-lone-blocks.html)                                   | `error` | `default`    | style       |
| [`no-lonely-if`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-lonely-if.html)                                       | `error` | `default`    | pedantic    |
| [`no-loop-func`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-loop-func.html)                                       | `error` | `default`    | pedantic    |
| [`no-loss-of-precision`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-loss-of-precision.html)                       | `error` | `default`    | correctness |
| [`no-magic-numbers`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-magic-numbers.html)                               | —       |              | style       |
| [`no-misleading-character-class`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-misleading-character-class.html)     | `error` | `default`    | correctness |
| [`no-multi-assign`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-multi-assign.html)                                 | `error` | `default`    | style       |
| [`no-multi-str`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-multi-str.html)                                       | `error` | `default`    | style       |
| [`no-negated-condition`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-negated-condition.html)                       | `error` | `default`    | pedantic    |
| [`no-nested-ternary`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-nested-ternary.html)                             | `off`   | `default`    | style       |
| [`no-new`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-new.html)                                                   | `error` | `default`    | suspicious  |
| [`no-new-func`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-new-func.html)                                         | `error` | `default`    | style       |
| [`no-new-native-nonconstructor`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-new-native-nonconstructor.html)       | `error` | `default`    | correctness |
| [`no-new-wrappers`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-new-wrappers.html)                                 | `error` | `default`    | pedantic    |
| [`no-nonoctal-decimal-escape`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-nonoctal-decimal-escape.html)           | `error` | `default`    | correctness |
| [`no-obj-calls`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-obj-calls.html)                                       | `error` | `default`    | correctness |
| [`no-object-constructor`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-object-constructor.html)                     | `error` | `default`    | pedantic    |
| [`no-param-reassign`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-param-reassign.html)                             | `error` | `default`    | restriction |
| [`no-plusplus`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-plusplus.html)                                         | —       |              | restriction |
| [`no-promise-executor-return`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-promise-executor-return.html)           | —       |              | pedantic    |
| [`no-proto`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-proto.html)                                               | `error` | `default`    | restriction |
| [`no-prototype-builtins`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-prototype-builtins.html)                     | `error` | `default`    | pedantic    |
| [`no-redeclare`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-redeclare.html)                                       | `error` | `default`    | pedantic    |
| [`no-regex-spaces`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-regex-spaces.html)                                 | `error` | `default`    | restriction |
| [`no-restricted-exports`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-restricted-exports.html)                     | —       |              | nursery     |
| [`no-restricted-globals`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-restricted-globals.html)                     | `error` | `default`    | restriction |
| [`no-restricted-imports`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-restricted-imports.html)                     | `error` | `default`    | restriction |
| [`no-restricted-properties`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-restricted-properties.html)               | —       |              | restriction |
| [`no-return-assign`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-return-assign.html)                               | `error` | `default`    | style       |
| [`no-script-url`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-script-url.html)                                     | `error` | `default`    | style       |
| [`no-self-assign`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-self-assign.html)                                   | `error` | `default`    | correctness |
| [`no-self-compare`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-self-compare.html)                                 | `error` | `default`    | pedantic    |
| [`no-sequences`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-sequences.html)                                       | `error` | `default`    | restriction |
| [`no-setter-return`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-setter-return.html)                               | `error` | `default`    | correctness |
| [`no-shadow`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-shadow.html)                                             | `error` | `default`    | suspicious  |
| [`no-shadow-restricted-names`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-shadow-restricted-names.html)           | `error` | `default`    | correctness |
| [`no-sparse-arrays`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-sparse-arrays.html)                               | `error` | `default`    | correctness |
| [`no-template-curly-in-string`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-template-curly-in-string.html)         | `error` | `default`    | style       |
| [`no-ternary`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-ternary.html)                                           | —       |              | style       |
| [`no-this-before-super`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-this-before-super.html)                       | `error` | `default`    | correctness |
| [`no-throw-literal`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-throw-literal.html)                               | `error` | `default`    | pedantic    |
| [`no-unassigned-vars`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unassigned-vars.html)                           | `error` | `default`    | correctness |
| [`no-undef`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-undef.html)                                               | `off`   | `typescript` | nursery     |
| [`no-undefined`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-undefined.html)                                       | —       |              | restriction |
| [`no-underscore-dangle`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-underscore-dangle.html)                       | `off`   | `default`    | suspicious  |
| [`no-unexpected-multiline`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unexpected-multiline.html)                 | `error` | `default`    | suspicious  |
| [`no-unmodified-loop-condition`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unmodified-loop-condition.html)       | `error` | `default`    | suspicious  |
| [`no-unneeded-ternary`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unneeded-ternary.html)                         | `error` | `default`    | suspicious  |
| [`no-unreachable`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unreachable.html)                                   | `error` | `default`    | correctness |
| [`no-unreachable-loop`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unreachable-loop.html)                         | —       |              | nursery     |
| [`no-unsafe-finally`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unsafe-finally.html)                             | `error` | `default`    | correctness |
| [`no-unsafe-negation`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unsafe-negation.html)                           | `error` | `default`    | correctness |
| [`no-unsafe-optional-chaining`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unsafe-optional-chaining.html)         | `error` | `default`    | correctness |
| [`no-unused-expressions`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unused-expressions.html)                     | `error` | `default`    | correctness |
| [`no-unused-labels`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unused-labels.html)                               | `error` | `default`    | correctness |
| [`no-unused-private-class-members`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unused-private-class-members.html) | `error` | `default`    | correctness |
| [`no-unused-vars`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-unused-vars.html)                                   | `error` | `default`    | correctness |
| [`no-use-before-define`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-use-before-define.html)                       | —       |              | restriction |
| [`no-useless-assignment`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-assignment.html)                     | —       |              | nursery     |
| [`no-useless-backreference`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-backreference.html)               | `error` | `default`    | correctness |
| [`no-useless-call`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-call.html)                                 | `error` | `default`    | perf        |
| [`no-useless-catch`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-catch.html)                               | `error` | `default`    | correctness |
| [`no-useless-computed-key`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-computed-key.html)                 | —       |              | style       |
| [`no-useless-concat`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-concat.html)                             | `error` | `default`    | suspicious  |
| [`no-useless-constructor`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-constructor.html)                   | `error` | `default`    | suspicious  |
| [`no-useless-escape`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-escape.html)                             | `error` | `default`    | correctness |
| [`no-useless-rename`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-rename.html)                             | `error` | `default`    | correctness |
| [`no-useless-return`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-useless-return.html)                             | `error` | `default`    | pedantic    |
| [`no-var`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-var.html)                                                   | `error` | `default`    | restriction |
| [`no-void`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-void.html)                                                 | —       |              | restriction |
| [`no-warning-comments`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-warning-comments.html)                         | —       |              | pedantic    |
| [`no-with`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/no-with.html)                                                 | `error` | `default`    | correctness |
| [`object-shorthand`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/object-shorthand.html)                               | `error` | `default`    | style       |
| [`one-var`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/one-var.html)                                                 | —       |              | style       |
| [`operator-assignment`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/operator-assignment.html)                         | `error` | `default`    | style       |
| [`prefer-arrow-callback`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-arrow-callback.html)                     | —       |              | style       |
| [`prefer-const`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-const.html)                                       | `error` | `default`    | style       |
| [`prefer-destructuring`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-destructuring.html)                       | —       |              | style       |
| [`prefer-exponentiation-operator`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-exponentiation-operator.html)   | `error` | `default`    | style       |
| [`prefer-named-capture-group`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-named-capture-group.html)           | —       |              | style       |
| [`prefer-numeric-literals`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-numeric-literals.html)                 | `error` | `default`    | style       |
| [`prefer-object-has-own`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-object-has-own.html)                     | —       |              | style       |
| [`prefer-object-spread`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-object-spread.html)                       | `error` | `default`    | style       |
| [`prefer-promise-reject-errors`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-promise-reject-errors.html)       | `error` | `default`    | pedantic    |
| [`prefer-regex-literals`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-regex-literals.html)                     | —       |              | style       |
| [`prefer-rest-params`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-rest-params.html)                           | `error` | `default`    | style       |
| [`prefer-spread`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-spread.html)                                     | `error` | `default`    | style       |
| [`prefer-template`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/prefer-template.html)                                 | —       |              | style       |
| [`preserve-caught-error`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/preserve-caught-error.html)                     | `error` | `default`    | suspicious  |
| [`radix`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/radix.html)                                                     | —       |              | pedantic    |
| [`require-await`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/require-await.html)                                     | —       |              | pedantic    |
| [`require-unicode-regexp`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/require-unicode-regexp.html)                   | —       |              | pedantic    |
| [`require-yield`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/require-yield.html)                                     | `error` | `default`    | correctness |
| [`sort-imports`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/sort-imports.html)                                       | —       |              | style       |
| [`sort-keys`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/sort-keys.html)                                             | —       |              | style       |
| [`sort-vars`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/sort-vars.html)                                             | `error` | `default`    | pedantic    |
| [`symbol-description`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/symbol-description.html)                           | `error` | `default`    | pedantic    |
| [`unicode-bom`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/unicode-bom.html)                                         | `error` | `default`    | restriction |
| [`use-isnan`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/use-isnan.html)                                             | `error` | `default`    | correctness |
| [`valid-typeof`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/valid-typeof.html)                                       | `error` | `default`    | correctness |
| [`vars-on-top`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/vars-on-top.html)                                         | `error` | `default`    | style       |
| [`yoda`](https://oxc.rs/docs/guide/usage/linter/rules/eslint/yoda.html)                                                       | `error` | `default`    | style       |

## import

| Rule                                                                                                                                 | Status  | Enabled by | Category    |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------- | ---------- | ----------- |
| [`import/consistent-type-specifier-style`](https://oxc.rs/docs/guide/usage/linter/rules/import/consistent-type-specifier-style.html) | `error` | `default`  | style       |
| [`import/default`](https://oxc.rs/docs/guide/usage/linter/rules/import/default.html)                                                 | `error` | `default`  | correctness |
| [`import/export`](https://oxc.rs/docs/guide/usage/linter/rules/import/export.html)                                                   | —       |            | nursery     |
| [`import/exports-last`](https://oxc.rs/docs/guide/usage/linter/rules/import/exports-last.html)                                       | —       |            | style       |
| [`import/extensions`](https://oxc.rs/docs/guide/usage/linter/rules/import/extensions.html)                                           | —       |            | restriction |
| [`import/first`](https://oxc.rs/docs/guide/usage/linter/rules/import/first.html)                                                     | `error` | `default`  | style       |
| [`import/group-exports`](https://oxc.rs/docs/guide/usage/linter/rules/import/group-exports.html)                                     | —       |            | style       |
| [`import/max-dependencies`](https://oxc.rs/docs/guide/usage/linter/rules/import/max-dependencies.html)                               | —       |            | pedantic    |
| [`import/named`](https://oxc.rs/docs/guide/usage/linter/rules/import/named.html)                                                     | —       |            | nursery     |
| [`import/namespace`](https://oxc.rs/docs/guide/usage/linter/rules/import/namespace.html)                                             | `error` | `default`  | correctness |
| [`import/newline-after-import`](https://oxc.rs/docs/guide/usage/linter/rules/import/newline-after-import.html)                       | —       |            | style       |
| [`import/no-absolute-path`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-absolute-path.html)                               | `error` | `default`  | suspicious  |
| [`import/no-amd`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-amd.html)                                                   | —       |            | restriction |
| [`import/no-anonymous-default-export`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-anonymous-default-export.html)         | —       |            | style       |
| [`import/no-commonjs`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-commonjs.html)                                         | —       |            | restriction |
| [`import/no-cycle`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-cycle.html)                                               | —       |            | restriction |
| [`import/no-default-export`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-default-export.html)                             | —       |            | restriction |
| [`import/no-duplicates`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-duplicates.html)                                     | `error` | `default`  | style       |
| [`import/no-dynamic-require`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-dynamic-require.html)                           | —       |            | restriction |
| [`import/no-empty-named-blocks`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-empty-named-blocks.html)                     | `error` | `default`  | suspicious  |
| [`import/no-mutable-exports`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-mutable-exports.html)                           | `error` | `default`  | style       |
| [`import/no-named-as-default`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-named-as-default.html)                         | `error` | `default`  | suspicious  |
| [`import/no-named-as-default-member`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-named-as-default-member.html)           | `error` | `default`  | suspicious  |
| [`import/no-named-default`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-named-default.html)                               | `error` | `default`  | style       |
| [`import/no-named-export`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-named-export.html)                                 | —       |            | style       |
| [`import/no-namespace`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-namespace.html)                                       | —       |            | style       |
| [`import/no-nodejs-modules`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-nodejs-modules.html)                             | —       |            | style       |
| [`import/no-relative-parent-imports`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-relative-parent-imports.html)           | —       |            | restriction |
| [`import/no-self-import`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-self-import.html)                                   | `error` | `default`  | suspicious  |
| [`import/no-unassigned-import`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-unassigned-import.html)                       | `off`   | `default`  | suspicious  |
| [`import/no-webpack-loader-syntax`](https://oxc.rs/docs/guide/usage/linter/rules/import/no-webpack-loader-syntax.html)               | `error` | `default`  | restriction |
| [`import/prefer-default-export`](https://oxc.rs/docs/guide/usage/linter/rules/import/prefer-default-export.html)                     | —       |            | style       |
| [`import/unambiguous`](https://oxc.rs/docs/guide/usage/linter/rules/import/unambiguous.html)                                         | —       |            | restriction |

## nextjs

| Rule                                                                                                                                                             | Status  | Enabled by | Category    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------- | ----------- |
| [`nextjs/google-font-display`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/google-font-display.html)                                                     | `error` | `nextjs`   | correctness |
| [`nextjs/google-font-preconnect`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/google-font-preconnect.html)                                               | `error` | `nextjs`   | correctness |
| [`nextjs/inline-script-id`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/inline-script-id.html)                                                           | `error` | `nextjs`   | correctness |
| [`nextjs/next-script-for-ga`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/next-script-for-ga.html)                                                       | `error` | `nextjs`   | correctness |
| [`nextjs/no-assign-module-variable`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-assign-module-variable.html)                                         | `error` | `nextjs`   | correctness |
| [`nextjs/no-async-client-component`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-async-client-component.html)                                         | `error` | `nextjs`   | correctness |
| [`nextjs/no-before-interactive-script-outside-document`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-before-interactive-script-outside-document.html) | `error` | `nextjs`   | correctness |
| [`nextjs/no-css-tags`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-css-tags.html)                                                                     | `error` | `nextjs`   | correctness |
| [`nextjs/no-document-import-in-page`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-document-import-in-page.html)                                       | `error` | `nextjs`   | correctness |
| [`nextjs/no-duplicate-head`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-duplicate-head.html)                                                         | `error` | `nextjs`   | correctness |
| [`nextjs/no-head-element`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-head-element.html)                                                             | `error` | `nextjs`   | correctness |
| [`nextjs/no-head-import-in-document`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-head-import-in-document.html)                                       | `error` | `nextjs`   | correctness |
| [`nextjs/no-html-link-for-pages`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-html-link-for-pages.html)                                               | `error` | `nextjs`   | correctness |
| [`nextjs/no-img-element`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-img-element.html)                                                               | `error` | `nextjs`   | correctness |
| [`nextjs/no-page-custom-font`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-page-custom-font.html)                                                     | `error` | `nextjs`   | correctness |
| [`nextjs/no-script-component-in-head`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-script-component-in-head.html)                                     | `error` | `nextjs`   | correctness |
| [`nextjs/no-styled-jsx-in-document`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-styled-jsx-in-document.html)                                         | `error` | `nextjs`   | correctness |
| [`nextjs/no-sync-scripts`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-sync-scripts.html)                                                             | `error` | `nextjs`   | correctness |
| [`nextjs/no-title-in-document-head`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-title-in-document-head.html)                                         | `error` | `nextjs`   | correctness |
| [`nextjs/no-typos`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-typos.html)                                                                           | `error` | `nextjs`   | correctness |
| [`nextjs/no-unwanted-polyfillio`](https://oxc.rs/docs/guide/usage/linter/rules/nextjs/no-unwanted-polyfillio.html)                                               | `error` | `nextjs`   | correctness |

## node

| Rule                                                                                                     | Status  | Enabled by | Category    |
| -------------------------------------------------------------------------------------------------------- | ------- | ---------- | ----------- |
| [`node/callback-return`](https://oxc.rs/docs/guide/usage/linter/rules/node/callback-return.html)         | —       |            | style       |
| [`node/exports-style`](https://oxc.rs/docs/guide/usage/linter/rules/node/exports-style.html)             | —       |            | style       |
| [`node/global-require`](https://oxc.rs/docs/guide/usage/linter/rules/node/global-require.html)           | `error` | `default`  | style       |
| [`node/handle-callback-err`](https://oxc.rs/docs/guide/usage/linter/rules/node/handle-callback-err.html) | `error` | `default`  | restriction |
| [`node/no-exports-assign`](https://oxc.rs/docs/guide/usage/linter/rules/node/no-exports-assign.html)     | `error` | `default`  | suspicious  |
| [`node/no-mixed-requires`](https://oxc.rs/docs/guide/usage/linter/rules/node/no-mixed-requires.html)     | —       |            | style       |
| [`node/no-new-require`](https://oxc.rs/docs/guide/usage/linter/rules/node/no-new-require.html)           | `error` | `default`  | restriction |
| [`node/no-path-concat`](https://oxc.rs/docs/guide/usage/linter/rules/node/no-path-concat.html)           | `error` | `default`  | restriction |
| [`node/no-process-env`](https://oxc.rs/docs/guide/usage/linter/rules/node/no-process-env.html)           | —       |            | restriction |
| [`node/no-sync`](https://oxc.rs/docs/guide/usage/linter/rules/node/no-sync.html)                         | —       |            | style       |
| [`node/no-top-level-await`](https://oxc.rs/docs/guide/usage/linter/rules/node/no-top-level-await.html)   | —       |            | restriction |

## oxc

| Rule                                                                                                                       | Status  | Enabled by | Category    |
| -------------------------------------------------------------------------------------------------------------------------- | ------- | ---------- | ----------- |
| [`oxc/approx-constant`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/approx-constant.html)                             | `error` | `default`  | suspicious  |
| [`oxc/bad-array-method-on-arguments`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-array-method-on-arguments.html) | `error` | `default`  | correctness |
| [`oxc/bad-bitwise-operator`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-bitwise-operator.html)                   | —       |            | restriction |
| [`oxc/bad-char-at-comparison`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-char-at-comparison.html)               | `error` | `default`  | correctness |
| [`oxc/bad-comparison-sequence`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-comparison-sequence.html)             | `error` | `default`  | correctness |
| [`oxc/bad-match-all-arg`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-match-all-arg.html)                         | `error` | `default`  | correctness |
| [`oxc/bad-min-max-func`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-min-max-func.html)                           | `error` | `default`  | correctness |
| [`oxc/bad-object-literal-comparison`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-object-literal-comparison.html) | `error` | `default`  | correctness |
| [`oxc/bad-replace-all-arg`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/bad-replace-all-arg.html)                     | `error` | `default`  | correctness |
| [`oxc/branches-sharing-code`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/branches-sharing-code.html)                 | —       |            | pedantic    |
| [`oxc/const-comparisons`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/const-comparisons.html)                         | `error` | `default`  | correctness |
| [`oxc/double-comparisons`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/double-comparisons.html)                       | `error` | `default`  | correctness |
| [`oxc/erasing-op`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/erasing-op.html)                                       | `error` | `default`  | correctness |
| [`oxc/misrefactored-assign-op`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/misrefactored-assign-op.html)             | `error` | `default`  | suspicious  |
| [`oxc/missing-throw`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/missing-throw.html)                                 | `error` | `default`  | correctness |
| [`oxc/no-accumulating-spread`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-accumulating-spread.html)               | —       |            | perf        |
| [`oxc/no-async-await`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-async-await.html)                               | —       |            | restriction |
| [`oxc/no-async-endpoint-handlers`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-async-endpoint-handlers.html)       | `error` | `default`  | suspicious  |
| [`oxc/no-barrel-file`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-barrel-file.html)                               | —       |            | restriction |
| [`oxc/no-const-enum`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-const-enum.html)                                 | —       |            | restriction |
| [`oxc/no-map-spread`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-map-spread.html)                                 | —       |            | perf        |
| [`oxc/no-optional-chaining`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-optional-chaining.html)                   | —       |            | restriction |
| [`oxc/no-rest-spread-properties`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-rest-spread-properties.html)         | —       |            | restriction |
| [`oxc/no-this-in-exported-function`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/no-this-in-exported-function.html)   | `error` | `default`  | suspicious  |
| [`oxc/number-arg-out-of-range`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/number-arg-out-of-range.html)             | `error` | `default`  | correctness |
| [`oxc/only-used-in-recursion`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/only-used-in-recursion.html)               | `error` | `default`  | correctness |
| [`oxc/uninvoked-array-callback`](https://oxc.rs/docs/guide/usage/linter/rules/oxc/uninvoked-array-callback.html)           | `error` | `default`  | correctness |

## promise

| Rule                                                                                                                       | Status  | Enabled by | Category    |
| -------------------------------------------------------------------------------------------------------------------------- | ------- | ---------- | ----------- |
| [`promise/always-return`](https://oxc.rs/docs/guide/usage/linter/rules/promise/always-return.html)                         | `off`   | `default`  | suspicious  |
| [`promise/avoid-new`](https://oxc.rs/docs/guide/usage/linter/rules/promise/avoid-new.html)                                 | —       |            | style       |
| [`promise/catch-or-return`](https://oxc.rs/docs/guide/usage/linter/rules/promise/catch-or-return.html)                     | `error` | `default`  | restriction |
| [`promise/no-callback-in-promise`](https://oxc.rs/docs/guide/usage/linter/rules/promise/no-callback-in-promise.html)       | `error` | `default`  | correctness |
| [`promise/no-multiple-resolved`](https://oxc.rs/docs/guide/usage/linter/rules/promise/no-multiple-resolved.html)           | `error` | `default`  | suspicious  |
| [`promise/no-nesting`](https://oxc.rs/docs/guide/usage/linter/rules/promise/no-nesting.html)                               | `warn`  | `default`  | style       |
| [`promise/no-new-statics`](https://oxc.rs/docs/guide/usage/linter/rules/promise/no-new-statics.html)                       | `error` | `default`  | correctness |
| [`promise/no-promise-in-callback`](https://oxc.rs/docs/guide/usage/linter/rules/promise/no-promise-in-callback.html)       | `error` | `default`  | suspicious  |
| [`promise/no-return-in-finally`](https://oxc.rs/docs/guide/usage/linter/rules/promise/no-return-in-finally.html)           | `warn`  | `default`  | nursery     |
| [`promise/no-return-wrap`](https://oxc.rs/docs/guide/usage/linter/rules/promise/no-return-wrap.html)                       | `error` | `default`  | style       |
| [`promise/param-names`](https://oxc.rs/docs/guide/usage/linter/rules/promise/param-names.html)                             | `error` | `default`  | style       |
| [`promise/prefer-await-to-callbacks`](https://oxc.rs/docs/guide/usage/linter/rules/promise/prefer-await-to-callbacks.html) | —       |            | style       |
| [`promise/prefer-await-to-then`](https://oxc.rs/docs/guide/usage/linter/rules/promise/prefer-await-to-then.html)           | —       |            | style       |
| [`promise/prefer-catch`](https://oxc.rs/docs/guide/usage/linter/rules/promise/prefer-catch.html)                           | —       |            | style       |
| [`promise/spec-only`](https://oxc.rs/docs/guide/usage/linter/rules/promise/spec-only.html)                                 | —       |            | restriction |
| [`promise/valid-params`](https://oxc.rs/docs/guide/usage/linter/rules/promise/valid-params.html)                           | `error` | `default`  | correctness |

## react

| Rule                                                                                                                                           | Status  | Enabled by | Category    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------- | ----------- |
| [`react/button-has-type`](https://oxc.rs/docs/guide/usage/linter/rules/react/button-has-type.html)                                             | —       |            | restriction |
| [`react/capitalized-calls`](https://oxc.rs/docs/guide/usage/linter/rules/react/capitalized-calls.html)                                         | `error` | `react`    | suspicious  |
| [`react/checked-requires-onchange-or-readonly`](https://oxc.rs/docs/guide/usage/linter/rules/react/checked-requires-onchange-or-readonly.html) | —       |            | pedantic    |
| [`react/display-name`](https://oxc.rs/docs/guide/usage/linter/rules/react/display-name.html)                                                   | `error` | `react`    | pedantic    |
| [`react/error-boundaries`](https://oxc.rs/docs/guide/usage/linter/rules/react/error-boundaries.html)                                           | `error` | `react`    | correctness |
| [`react/exhaustive-deps`](https://oxc.rs/docs/guide/usage/linter/rules/react/exhaustive-deps.html)                                             | `error` | `react`    | correctness |
| [`react/exhaustive-effect-dependencies`](https://oxc.rs/docs/guide/usage/linter/rules/react/exhaustive-effect-dependencies.html)               | `error` | `react`    | suspicious  |
| [`react/forbid-component-props`](https://oxc.rs/docs/guide/usage/linter/rules/react/forbid-component-props.html)                               | —       |            | restriction |
| [`react/forbid-dom-props`](https://oxc.rs/docs/guide/usage/linter/rules/react/forbid-dom-props.html)                                           | —       |            | restriction |
| [`react/forbid-elements`](https://oxc.rs/docs/guide/usage/linter/rules/react/forbid-elements.html)                                             | —       |            | restriction |
| [`react/forward-ref-uses-ref`](https://oxc.rs/docs/guide/usage/linter/rules/react/forward-ref-uses-ref.html)                                   | `error` | `react`    | correctness |
| [`react/function-component-definition`](https://oxc.rs/docs/guide/usage/linter/rules/react/function-component-definition.html)                 | —       |            | style       |
| [`react/globals`](https://oxc.rs/docs/guide/usage/linter/rules/react/globals.html)                                                             | `error` | `react`    | correctness |
| [`react/hook-use-state`](https://oxc.rs/docs/guide/usage/linter/rules/react/hook-use-state.html)                                               | —       |            | style       |
| [`react/hooks`](https://oxc.rs/docs/guide/usage/linter/rules/react/hooks.html)                                                                 | `error` | `react`    | suspicious  |
| [`react/iframe-missing-sandbox`](https://oxc.rs/docs/guide/usage/linter/rules/react/iframe-missing-sandbox.html)                               | `error` | `react`    | suspicious  |
| [`react/immutability`](https://oxc.rs/docs/guide/usage/linter/rules/react/immutability.html)                                                   | `error` | `react`    | correctness |
| [`react/incompatible-library`](https://oxc.rs/docs/guide/usage/linter/rules/react/incompatible-library.html)                                   | `warn`  | `react`    | correctness |
| [`react/invariant`](https://oxc.rs/docs/guide/usage/linter/rules/react/invariant.html)                                                         | —       |            | restriction |
| [`react/jsx-boolean-value`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-boolean-value.html)                                         | —       |            | style       |
| [`react/jsx-curly-brace-presence`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-curly-brace-presence.html)                           | —       |            | style       |
| [`react/jsx-filename-extension`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-filename-extension.html)                               | —       |            | restriction |
| [`react/jsx-fragments`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-fragments.html)                                                 | —       |            | style       |
| [`react/jsx-handler-names`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-handler-names.html)                                         | —       |            | style       |
| [`react/jsx-key`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-key.html)                                                             | `error` | `react`    | correctness |
| [`react/jsx-max-depth`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-max-depth.html)                                                 | —       |            | style       |
| [`react/jsx-no-comment-textnodes`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-comment-textnodes.html)                           | `error` | `react`    | suspicious  |
| [`react/jsx-no-constructed-context-values`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-constructed-context-values.html)         | —       |            | perf        |
| [`react/jsx-no-duplicate-props`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-duplicate-props.html)                               | `error` | `react`    | correctness |
| [`react/jsx-no-literals`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-literals.html)                                             | —       |            | restriction |
| [`react/jsx-no-script-url`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-script-url.html)                                         | `error` | `react`    | suspicious  |
| [`react/jsx-no-target-blank`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-target-blank.html)                                     | —       |            | pedantic    |
| [`react/jsx-no-undef`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-undef.html)                                                   | `error` | `react`    | correctness |
| [`react/jsx-no-useless-fragment`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-no-useless-fragment.html)                             | —       |            | pedantic    |
| [`react/jsx-pascal-case`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-pascal-case.html)                                             | —       |            | style       |
| [`react/jsx-props-no-spread-multi`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-props-no-spread-multi.html)                         | `error` | `react`    | correctness |
| [`react/jsx-props-no-spreading`](https://oxc.rs/docs/guide/usage/linter/rules/react/jsx-props-no-spreading.html)                               | —       |            | style       |
| [`react/memo-dependencies`](https://oxc.rs/docs/guide/usage/linter/rules/react/memo-dependencies.html)                                         | `error` | `react`    | suspicious  |
| [`react/no-array-index-key`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-array-index-key.html)                                       | —       |            | perf        |
| [`react/no-children-prop`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-children-prop.html)                                           | `error` | `react`    | correctness |
| [`react/no-clone-element`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-clone-element.html)                                           | —       |            | restriction |
| [`react/no-danger`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-danger.html)                                                         | —       |            | restriction |
| [`react/no-danger-with-children`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-danger-with-children.html)                             | `error` | `react`    | correctness |
| [`react/no-deriving-state-in-effects`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-deriving-state-in-effects.html)                   | `error` | `react`    | perf        |
| [`react/no-did-mount-set-state`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-did-mount-set-state.html)                               | `error` | `react`    | correctness |
| [`react/no-did-update-set-state`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-did-update-set-state.html)                             | `error` | `react`    | correctness |
| [`react/no-direct-mutation-state`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-direct-mutation-state.html)                           | `error` | `react`    | correctness |
| [`react/no-find-dom-node`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-find-dom-node.html)                                           | `error` | `react`    | correctness |
| [`react/no-is-mounted`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-is-mounted.html)                                                 | `error` | `react`    | correctness |
| [`react/no-multi-comp`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-multi-comp.html)                                                 | —       |            | restriction |
| [`react/no-namespace`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-namespace.html)                                                   | `error` | `react`    | suspicious  |
| [`react/no-object-type-as-default-prop`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-object-type-as-default-prop.html)               | —       |            | perf        |
| [`react/no-react-children`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-react-children.html)                                         | —       |            | restriction |
| [`react/no-redundant-should-component-update`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-redundant-should-component-update.html)   | —       |            | style       |
| [`react/no-render-return-value`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-render-return-value.html)                               | `error` | `react`    | correctness |
| [`react/no-set-state`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-set-state.html)                                                   | —       |            | style       |
| [`react/no-string-refs`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-string-refs.html)                                               | `error` | `react`    | correctness |
| [`react/no-this-in-sfc`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-this-in-sfc.html)                                               | `error` | `react`    | correctness |
| [`react/no-unescaped-entities`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-unescaped-entities.html)                                 | `error` | `react`    | pedantic    |
| [`react/no-unknown-property`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-unknown-property.html)                                     | —       |            | restriction |
| [`react/no-unsafe`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-unsafe.html)                                                         | `error` | `react`    | correctness |
| [`react/no-unstable-nested-components`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-unstable-nested-components.html)                 | `error` | `react`    | suspicious  |
| [`react/no-will-update-set-state`](https://oxc.rs/docs/guide/usage/linter/rules/react/no-will-update-set-state.html)                           | `error` | `react`    | correctness |
| [`react/only-export-components`](https://oxc.rs/docs/guide/usage/linter/rules/react/only-export-components.html)                               | —       |            | restriction |
| [`react/prefer-es6-class`](https://oxc.rs/docs/guide/usage/linter/rules/react/prefer-es6-class.html)                                           | —       |            | style       |
| [`react/prefer-function-component`](https://oxc.rs/docs/guide/usage/linter/rules/react/prefer-function-component.html)                         | —       |            | restriction |
| [`react/preserve-manual-memoization`](https://oxc.rs/docs/guide/usage/linter/rules/react/preserve-manual-memoization.html)                     | `error` | `react`    | correctness |
| [`react/purity`](https://oxc.rs/docs/guide/usage/linter/rules/react/purity.html)                                                               | `error` | `react`    | correctness |
| [`react/react-in-jsx-scope`](https://oxc.rs/docs/guide/usage/linter/rules/react/react-in-jsx-scope.html)                                       | `off`   | `react`    | suspicious  |
| [`react/refs`](https://oxc.rs/docs/guide/usage/linter/rules/react/refs.html)                                                                   | `error` | `react`    | correctness |
| [`react/require-render-return`](https://oxc.rs/docs/guide/usage/linter/rules/react/require-render-return.html)                                 | `error` | `react`    | nursery     |
| [`react/rule-suppression`](https://oxc.rs/docs/guide/usage/linter/rules/react/rule-suppression.html)                                           | —       |            | restriction |
| [`react/rules-of-hooks`](https://oxc.rs/docs/guide/usage/linter/rules/react/rules-of-hooks.html)                                               | `error` | `react`    | pedantic    |
| [`react/self-closing-comp`](https://oxc.rs/docs/guide/usage/linter/rules/react/self-closing-comp.html)                                         | —       |            | style       |
| [`react/set-state-in-effect`](https://oxc.rs/docs/guide/usage/linter/rules/react/set-state-in-effect.html)                                     | `error` | `react`    | correctness |
| [`react/set-state-in-render`](https://oxc.rs/docs/guide/usage/linter/rules/react/set-state-in-render.html)                                     | `error` | `react`    | correctness |
| [`react/state-in-constructor`](https://oxc.rs/docs/guide/usage/linter/rules/react/state-in-constructor.html)                                   | —       |            | style       |
| [`react/static-components`](https://oxc.rs/docs/guide/usage/linter/rules/react/static-components.html)                                         | `error` | `react`    | correctness |
| [`react/style-prop-object`](https://oxc.rs/docs/guide/usage/linter/rules/react/style-prop-object.html)                                         | `error` | `react`    | suspicious  |
| [`react/syntax`](https://oxc.rs/docs/guide/usage/linter/rules/react/syntax.html)                                                               | —       |            | restriction |
| [`react/todo`](https://oxc.rs/docs/guide/usage/linter/rules/react/todo.html)                                                                   | —       |            | restriction |
| [`react/unsupported-syntax`](https://oxc.rs/docs/guide/usage/linter/rules/react/unsupported-syntax.html)                                       | `warn`  | `react`    | restriction |
| [`react/use-memo`](https://oxc.rs/docs/guide/usage/linter/rules/react/use-memo.html)                                                           | `error` | `react`    | correctness |
| [`react/void-dom-elements-no-children`](https://oxc.rs/docs/guide/usage/linter/rules/react/void-dom-elements-no-children.html)                 | `error` | `react`    | correctness |
| [`react/void-use-memo`](https://oxc.rs/docs/guide/usage/linter/rules/react/void-use-memo.html)                                                 | `error` | `react`    | correctness |

## react-perf

| Rule                                                                                                                                 | Status | Enabled by | Category |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------ | ---------- | -------- |
| [`react-perf/jsx-no-jsx-as-prop`](https://oxc.rs/docs/guide/usage/linter/rules/react_perf/jsx-no-jsx-as-prop.html)                   | —      |            | perf     |
| [`react-perf/jsx-no-new-array-as-prop`](https://oxc.rs/docs/guide/usage/linter/rules/react_perf/jsx-no-new-array-as-prop.html)       | —      |            | perf     |
| [`react-perf/jsx-no-new-function-as-prop`](https://oxc.rs/docs/guide/usage/linter/rules/react_perf/jsx-no-new-function-as-prop.html) | —      |            | perf     |
| [`react-perf/jsx-no-new-object-as-prop`](https://oxc.rs/docs/guide/usage/linter/rules/react_perf/jsx-no-new-object-as-prop.html)     | —      |            | perf     |

## typescript

| Rule                                                                                                                                                                   | Status  | Enabled by   | Category    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------------ | ----------- |
| [`typescript/adjacent-overload-signatures`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/adjacent-overload-signatures.html)                                 | `error` | `typescript` | style       |
| [`typescript/array-type`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/array-type.html)                                                                     | `error` | `typescript` | style       |
| [`typescript/await-thenable`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/await-thenable.html)                                                             | `error` | `default`    | correctness |
| [`typescript/ban-ts-comment`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/ban-ts-comment.html)                                                             | `error` | `typescript` | pedantic    |
| [`typescript/ban-tslint-comment`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/ban-tslint-comment.html)                                                     | `error` | `typescript` | style       |
| [`typescript/ban-types`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/ban-types.html)                                                                       | —       |              | pedantic    |
| [`typescript/class-literal-property-style`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/class-literal-property-style.html)                                 | `error` | `typescript` | style       |
| [`typescript/consistent-generic-constructors`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-generic-constructors.html)                           | `error` | `typescript` | style       |
| [`typescript/consistent-indexed-object-style`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-indexed-object-style.html)                           | `error` | `typescript` | style       |
| [`typescript/consistent-return`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-return.html)                                                       | `error` | `default`    | suspicious  |
| [`typescript/consistent-type-assertions`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-type-assertions.html)                                     | `error` | `typescript` | style       |
| [`typescript/consistent-type-definitions`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-type-definitions.html)                                   | `error` | `typescript` | style       |
| [`typescript/consistent-type-exports`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-type-exports.html)                                           | —       |              | style       |
| [`typescript/consistent-type-imports`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/consistent-type-imports.html)                                           | —       |              | style       |
| [`typescript/dot-notation`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/dot-notation.html)                                                                 | —       |              | style       |
| [`typescript/explicit-function-return-type`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/explicit-function-return-type.html)                               | —       |              | restriction |
| [`typescript/explicit-member-accessibility`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/explicit-member-accessibility.html)                               | —       |              | restriction |
| [`typescript/explicit-module-boundary-types`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/explicit-module-boundary-types.html)                             | —       |              | restriction |
| [`typescript/method-signature-style`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/method-signature-style.html)                                             | —       |              | style       |
| [`typescript/no-array-delete`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-array-delete.html)                                                           | `error` | `default`    | correctness |
| [`typescript/no-base-to-string`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-base-to-string.html)                                                       | `error` | `default`    | correctness |
| [`typescript/no-confusing-non-null-assertion`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-confusing-non-null-assertion.html)                           | `error` | `default`    | suspicious  |
| [`typescript/no-confusing-void-expression`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-confusing-void-expression.html)                                 | —       |              | pedantic    |
| [`typescript/no-deprecated`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-deprecated.html)                                                               | —       |              | pedantic    |
| [`typescript/no-duplicate-enum-values`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-duplicate-enum-values.html)                                         | `error` | `default`    | correctness |
| [`typescript/no-duplicate-type-constituents`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-duplicate-type-constituents.html)                             | `error` | `default`    | correctness |
| [`typescript/no-dynamic-delete`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-dynamic-delete.html)                                                       | —       |              | restriction |
| [`typescript/no-empty-interface`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-empty-interface.html)                                                     | —       |              | style       |
| [`typescript/no-empty-object-type`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-empty-object-type.html)                                                 | `error` | `typescript` | restriction |
| [`typescript/no-explicit-any`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-explicit-any.html)                                                           | `error` | `typescript` | restriction |
| [`typescript/no-extra-non-null-assertion`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-extra-non-null-assertion.html)                                   | `error` | `default`    | correctness |
| [`typescript/no-extraneous-class`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-extraneous-class.html)                                                   | `off`   | `typescript` | suspicious  |
| [`typescript/no-floating-promises`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-floating-promises.html)                                                 | `error` | `default`    | correctness |
| [`typescript/no-for-in-array`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-for-in-array.html)                                                           | `error` | `default`    | correctness |
| [`typescript/no-generated-empty-object-type`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-generated-empty-object-type.html)                             | `error` | `default`    | suspicious  |
| [`typescript/no-implied-eval`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-implied-eval.html)                                                           | `error` | `default`    | correctness |
| [`typescript/no-import-type-side-effects`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-import-type-side-effects.html)                                   | —       |              | restriction |
| [`typescript/no-inferrable-types`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-inferrable-types.html)                                                   | `error` | `typescript` | style       |
| [`typescript/no-invalid-void-type`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-invalid-void-type.html)                                                 | —       |              | restriction |
| [`typescript/no-meaningless-void-operator`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-meaningless-void-operator.html)                                 | `off`   | `typescript` | correctness |
| [`typescript/no-misused-new`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-misused-new.html)                                                             | `error` | `default`    | correctness |
| [`typescript/no-misused-promises`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-misused-promises.html)                                                   | `error` | `typescript` | pedantic    |
| [`typescript/no-misused-spread`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-misused-spread.html)                                                       | `off`   | `typescript` | correctness |
| [`typescript/no-mixed-enums`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-mixed-enums.html)                                                             | —       |              | pedantic    |
| [`typescript/no-namespace`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-namespace.html)                                                                 | `error` | `typescript` | restriction |
| [`typescript/no-non-null-asserted-nullish-coalescing`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-non-null-asserted-nullish-coalescing.html)           | `error` | `default`    | suspicious  |
| [`typescript/no-non-null-asserted-optional-chain`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-non-null-asserted-optional-chain.html)                   | `error` | `default`    | correctness |
| [`typescript/no-non-null-assertion`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-non-null-assertion.html)                                               | —       |              | restriction |
| [`typescript/no-redundant-type-constituents`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-redundant-type-constituents.html)                             | `error` | `default`    | correctness |
| [`typescript/no-require-imports`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-require-imports.html)                                                     | `error` | `typescript` | restriction |
| [`typescript/no-restricted-types`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-restricted-types.html)                                                   | —       |              | restriction |
| [`typescript/no-this-alias`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-this-alias.html)                                                               | `error` | `default`    | correctness |
| [`typescript/no-unnecessary-boolean-literal-compare`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-boolean-literal-compare.html)             | `error` | `default`    | suspicious  |
| [`typescript/no-unnecessary-condition`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-condition.html)                                         | —       |              | nursery     |
| [`typescript/no-unnecessary-parameter-property-assignment`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-parameter-property-assignment.html) | `off`   | `typescript` | correctness |
| [`typescript/no-unnecessary-qualifier`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-qualifier.html)                                         | —       |              | style       |
| [`typescript/no-unnecessary-template-expression`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-template-expression.html)                     | `error` | `default`    | suspicious  |
| [`typescript/no-unnecessary-type-arguments`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-type-arguments.html)                               | `error` | `default`    | suspicious  |
| [`typescript/no-unnecessary-type-assertion`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-type-assertion.html)                               | `error` | `default`    | suspicious  |
| [`typescript/no-unnecessary-type-constraint`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-type-constraint.html)                             | `error` | `default`    | suspicious  |
| [`typescript/no-unnecessary-type-conversion`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-type-conversion.html)                             | `error` | `default`    | suspicious  |
| [`typescript/no-unnecessary-type-parameters`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unnecessary-type-parameters.html)                             | `error` | `default`    | suspicious  |
| [`typescript/no-unsafe-argument`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-argument.html)                                                     | —       |              | pedantic    |
| [`typescript/no-unsafe-assignment`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-assignment.html)                                                 | —       |              | pedantic    |
| [`typescript/no-unsafe-call`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-call.html)                                                             | —       |              | pedantic    |
| [`typescript/no-unsafe-class-instance-assignment`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-class-instance-assignment.html)                   | `error` | `default`    | suspicious  |
| [`typescript/no-unsafe-declaration-merging`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-declaration-merging.html)                               | `error` | `default`    | correctness |
| [`typescript/no-unsafe-enum-assignment`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-enum-assignment.html)                                       | `error` | `default`    | suspicious  |
| [`typescript/no-unsafe-enum-comparison`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-enum-comparison.html)                                       | `error` | `default`    | suspicious  |
| [`typescript/no-unsafe-function-type`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-function-type.html)                                           | `error` | `typescript` | pedantic    |
| [`typescript/no-unsafe-member-access`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-member-access.html)                                           | —       |              | pedantic    |
| [`typescript/no-unsafe-return`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-return.html)                                                         | —       |              | pedantic    |
| [`typescript/no-unsafe-type-assertion`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-type-assertion.html)                                         | `error` | `default`    | suspicious  |
| [`typescript/no-unsafe-unary-minus`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-unsafe-unary-minus.html)                                               | `error` | `default`    | correctness |
| [`typescript/no-useless-default-assignment`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-useless-default-assignment.html)                               | `off`   | `typescript` | correctness |
| [`typescript/no-useless-empty-export`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-useless-empty-export.html)                                           | `off`   | `typescript` | correctness |
| [`typescript/no-var-requires`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-var-requires.html)                                                           | —       |              | restriction |
| [`typescript/no-wrapper-object-types`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/no-wrapper-object-types.html)                                           | `error` | `default`    | correctness |
| [`typescript/non-nullable-type-assertion-style`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/non-nullable-type-assertion-style.html)                       | —       |              | restriction |
| [`typescript/only-throw-error`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/only-throw-error.html)                                                         | —       |              | pedantic    |
| [`typescript/parameter-properties`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/parameter-properties.html)                                                 | —       |              | style       |
| [`typescript/prefer-as-const`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-as-const.html)                                                           | `error` | `default`    | correctness |
| [`typescript/prefer-enum-initializers`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-enum-initializers.html)                                         | —       |              | pedantic    |
| [`typescript/prefer-find`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-find.html)                                                                   | —       |              | style       |
| [`typescript/prefer-for-of`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-for-of.html)                                                               | `error` | `typescript` | style       |
| [`typescript/prefer-function-type`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-function-type.html)                                                 | `error` | `typescript` | style       |
| [`typescript/prefer-includes`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-includes.html)                                                           | —       |              | pedantic    |
| [`typescript/prefer-literal-enum-member`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-literal-enum-member.html)                                     | —       |              | restriction |
| [`typescript/prefer-namespace-keyword`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-namespace-keyword.html)                                         | `error` | `default`    | correctness |
| [`typescript/prefer-nullish-coalescing`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-nullish-coalescing.html)                                       | —       |              | pedantic    |
| [`typescript/prefer-optional-chain`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-optional-chain.html)                                               | —       |              | nursery     |
| [`typescript/prefer-promise-reject-errors`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-promise-reject-errors.html)                                 | —       |              | pedantic    |
| [`typescript/prefer-readonly`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-readonly.html)                                                           | —       |              | style       |
| [`typescript/prefer-readonly-parameter-types`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-readonly-parameter-types.html)                           | —       |              | pedantic    |
| [`typescript/prefer-reduce-type-parameter`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-reduce-type-parameter.html)                                 | —       |              | style       |
| [`typescript/prefer-regexp-exec`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-regexp-exec.html)                                                     | —       |              | style       |
| [`typescript/prefer-return-this-type`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-return-this-type.html)                                           | —       |              | style       |
| [`typescript/prefer-string-starts-ends-with`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-string-starts-ends-with.html)                             | —       |              | style       |
| [`typescript/prefer-ts-expect-error`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/prefer-ts-expect-error.html)                                             | —       |              | pedantic    |
| [`typescript/promise-function-async`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/promise-function-async.html)                                             | —       |              | restriction |
| [`typescript/related-getter-setter-pairs`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/related-getter-setter-pairs.html)                                   | —       |              | pedantic    |
| [`typescript/require-array-sort-compare`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/require-array-sort-compare.html)                                     | `off`   | `typescript` | correctness |
| [`typescript/require-await`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/require-await.html)                                                               | —       |              | pedantic    |
| [`typescript/restrict-plus-operands`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/restrict-plus-operands.html)                                             | —       |              | pedantic    |
| [`typescript/restrict-template-expressions`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/restrict-template-expressions.html)                               | `error` | `default`    | correctness |
| [`typescript/return-await`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/return-await.html)                                                                 | —       |              | pedantic    |
| [`typescript/strict-boolean-expressions`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/strict-boolean-expressions.html)                                     | —       |              | pedantic    |
| [`typescript/strict-void-return`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/strict-void-return.html)                                                     | —       |              | pedantic    |
| [`typescript/switch-exhaustiveness-check`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/switch-exhaustiveness-check.html)                                   | —       |              | pedantic    |
| [`typescript/triple-slash-reference`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/triple-slash-reference.html)                                             | `error` | `default`    | correctness |
| [`typescript/unbound-method`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/unbound-method.html)                                                             | `error` | `default`    | correctness |
| [`typescript/unified-signatures`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/unified-signatures.html)                                                     | —       |              | style       |
| [`typescript/use-unknown-in-catch-callback-variable`](https://oxc.rs/docs/guide/usage/linter/rules/typescript/use-unknown-in-catch-callback-variable.html)             | —       |              | restriction |

## unicorn

| Rule                                                                                                                                                   | Status  | Enabled by    | Category    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- | ------------- | ----------- |
| [`unicorn/catch-error-name`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/catch-error-name.html)                                               | `error` | `default`     | style       |
| [`unicorn/consistent-assert`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/consistent-assert.html)                                             | `error` | `default`     | pedantic    |
| [`unicorn/consistent-date-clone`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/consistent-date-clone.html)                                     | `error` | `default`     | style       |
| [`unicorn/consistent-empty-array-spread`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/consistent-empty-array-spread.html)                     | `error` | `default`     | pedantic    |
| [`unicorn/consistent-existence-index-check`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/consistent-existence-index-check.html)               | `error` | `default`     | style       |
| [`unicorn/consistent-function-scoping`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/consistent-function-scoping.html)                         | `off`   | `default`     | suspicious  |
| [`unicorn/consistent-template-literal-escape`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/consistent-template-literal-escape.html)           | `error` | `default`     | style       |
| [`unicorn/custom-error-definition`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/custom-error-definition.html)                                 | `error` | `default`     | style       |
| [`unicorn/empty-brace-spaces`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/empty-brace-spaces.html)                                           | `error` | `default`     | style       |
| [`unicorn/error-message`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/error-message.html)                                                     | `error` | `default`     | style       |
| [`unicorn/escape-case`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/escape-case.html)                                                         | `error` | `default`     | pedantic    |
| [`unicorn/explicit-length-check`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/explicit-length-check.html)                                     | `off`   | `default`     | pedantic    |
| [`unicorn/explicit-timer-delay`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/explicit-timer-delay.html)                                       | `error` | `default`     | style       |
| [`unicorn/filename-case`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/filename-case.html)                                                     | `error` | `opinionated` | style       |
| [`unicorn/import-style`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/import-style.html)                                                       | —       |               | restriction |
| [`unicorn/max-nested-calls`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/max-nested-calls.html)                                               | —       |               | style       |
| [`unicorn/new-for-builtins`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/new-for-builtins.html)                                               | `error` | `default`     | pedantic    |
| [`unicorn/no-abusive-eslint-disable`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-abusive-eslint-disable.html)                             | `off`   | `default`     | restriction |
| [`unicorn/no-accessor-recursion`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-accessor-recursion.html)                                     | `error` | `default`     | suspicious  |
| [`unicorn/no-anonymous-default-export`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-anonymous-default-export.html)                         | `error` | `default`     | restriction |
| [`unicorn/no-array-callback-reference`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-callback-reference.html)                         | `off`   | `default`     | pedantic    |
| [`unicorn/no-array-fill-with-reference-type`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-fill-with-reference-type.html)             | `error` | `default`     | suspicious  |
| [`unicorn/no-array-for-each`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-for-each.html)                                             | `error` | `opinionated` | restriction |
| [`unicorn/no-array-method-this-argument`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-method-this-argument.html)                     | `error` | `default`     | style       |
| [`unicorn/no-array-reduce`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-reduce.html)                                                 | `off`   | `default`     | restriction |
| [`unicorn/no-array-reverse`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-reverse.html)                                               | `error` | `default`     | suspicious  |
| [`unicorn/no-array-sort`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-array-sort.html)                                                     | `error` | `default`     | suspicious  |
| [`unicorn/no-await-expression-member`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-await-expression-member.html)                           | `error` | `default`     | style       |
| [`unicorn/no-await-in-promise-methods`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-await-in-promise-methods.html)                         | `error` | `default`     | correctness |
| [`unicorn/no-confusing-array-with`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-confusing-array-with.html)                                 | `error` | `default`     | suspicious  |
| [`unicorn/no-console-spaces`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-console-spaces.html)                                             | `error` | `default`     | style       |
| [`unicorn/no-document-cookie`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-document-cookie.html)                                           | `error` | `default`     | restriction |
| [`unicorn/no-empty-file`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-empty-file.html)                                                     | `error` | `default`     | correctness |
| [`unicorn/no-hex-escape`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-hex-escape.html)                                                     | `error` | `default`     | pedantic    |
| [`unicorn/no-immediate-mutation`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-immediate-mutation.html)                                     | `error` | `default`     | pedantic    |
| [`unicorn/no-instanceof-array`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-instanceof-array.html)                                         | —       |               | pedantic    |
| [`unicorn/no-instanceof-builtins`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-instanceof-builtins.html)                                   | `error` | `default`     | suspicious  |
| [`unicorn/no-invalid-fetch-options`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-invalid-fetch-options.html)                               | `error` | `default`     | correctness |
| [`unicorn/no-invalid-remove-event-listener`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-invalid-remove-event-listener.html)               | `error` | `default`     | correctness |
| [`unicorn/no-length-as-slice-end`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-length-as-slice-end.html)                                   | —       |               | restriction |
| [`unicorn/no-lonely-if`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-lonely-if.html)                                                       | `error` | `default`     | pedantic    |
| [`unicorn/no-magic-array-flat-depth`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-magic-array-flat-depth.html)                             | `error` | `default`     | restriction |
| [`unicorn/no-negated-condition`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-negated-condition.html)                                       | —       |               | pedantic    |
| [`unicorn/no-negation-in-equality-check`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-negation-in-equality-check.html)                     | `error` | `default`     | pedantic    |
| [`unicorn/no-nested-ternary`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-nested-ternary.html)                                             | `error` | `default`     | style       |
| [`unicorn/no-new-array`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-new-array.html)                                                       | `error` | `default`     | correctness |
| [`unicorn/no-new-buffer`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-new-buffer.html)                                                     | `error` | `default`     | pedantic    |
| [`unicorn/no-null`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-null.html)                                                                 | `off`   | `default`     | style       |
| [`unicorn/no-object-as-default-parameter`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-object-as-default-parameter.html)                   | `off`   | `default`     | pedantic    |
| [`unicorn/no-process-exit`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-process-exit.html)                                                 | `error` | `default`     | restriction |
| [`unicorn/no-single-promise-in-promise-methods`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-single-promise-in-promise-methods.html)       | `error` | `default`     | correctness |
| [`unicorn/no-static-only-class`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-static-only-class.html)                                       | `error` | `default`     | pedantic    |
| [`unicorn/no-thenable`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-thenable.html)                                                         | `error` | `default`     | correctness |
| [`unicorn/no-this-assignment`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-this-assignment.html)                                           | `error` | `default`     | pedantic    |
| [`unicorn/no-typeof-undefined`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-typeof-undefined.html)                                         | `error` | `default`     | pedantic    |
| [`unicorn/no-unnecessary-array-flat-depth`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-unnecessary-array-flat-depth.html)                 | `error` | `default`     | pedantic    |
| [`unicorn/no-unnecessary-array-splice-count`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-unnecessary-array-splice-count.html)             | `error` | `default`     | pedantic    |
| [`unicorn/no-unnecessary-await`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-unnecessary-await.html)                                       | `error` | `default`     | correctness |
| [`unicorn/no-unnecessary-slice-end`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-unnecessary-slice-end.html)                               | `error` | `default`     | pedantic    |
| [`unicorn/no-unreadable-array-destructuring`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-unreadable-array-destructuring.html)             | `error` | `default`     | style       |
| [`unicorn/no-unreadable-iife`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-unreadable-iife.html)                                           | `error` | `default`     | pedantic    |
| [`unicorn/no-useless-collection-argument`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-collection-argument.html)                   | `error` | `default`     | style       |
| [`unicorn/no-useless-error-capture-stack-trace`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-error-capture-stack-trace.html)       | `error` | `default`     | suspicious  |
| [`unicorn/no-useless-fallback-in-spread`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-fallback-in-spread.html)                     | `error` | `default`     | correctness |
| [`unicorn/no-useless-iterator-to-array`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-iterator-to-array.html)                       | `error` | `default`     | nursery     |
| [`unicorn/no-useless-length-check`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-length-check.html)                                 | `error` | `default`     | correctness |
| [`unicorn/no-useless-promise-resolve-reject`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-promise-resolve-reject.html)             | `error` | `default`     | pedantic    |
| [`unicorn/no-useless-spread`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-spread.html)                                             | `error` | `default`     | correctness |
| [`unicorn/no-useless-switch-case`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-switch-case.html)                                   | `error` | `default`     | pedantic    |
| [`unicorn/no-useless-undefined`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-useless-undefined.html)                                       | `error` | `opinionated` | pedantic    |
| [`unicorn/no-zero-fractions`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-zero-fractions.html)                                             | `error` | `default`     | style       |
| [`unicorn/number-literal-case`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/number-literal-case.html)                                         | `error` | `default`     | style       |
| [`unicorn/numeric-separators-style`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/numeric-separators-style.html)                               | `error` | `default`     | style       |
| [`unicorn/prefer-add-event-listener`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-add-event-listener.html)                             | `error` | `default`     | suspicious  |
| [`unicorn/prefer-array-find`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-array-find.html)                                             | `error` | `default`     | perf        |
| [`unicorn/prefer-array-flat`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-array-flat.html)                                             | `error` | `default`     | pedantic    |
| [`unicorn/prefer-array-flat-map`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-array-flat-map.html)                                     | `error` | `default`     | perf        |
| [`unicorn/prefer-array-index-of`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-array-index-of.html)                                     | `error` | `default`     | style       |
| [`unicorn/prefer-array-some`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-array-some.html)                                             | `error` | `default`     | pedantic    |
| [`unicorn/prefer-at`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-at.html)                                                             | `error` | `default`     | pedantic    |
| [`unicorn/prefer-bigint-literals`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-bigint-literals.html)                                   | `error` | `default`     | style       |
| [`unicorn/prefer-blob-reading-methods`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-blob-reading-methods.html)                         | `error` | `default`     | pedantic    |
| [`unicorn/prefer-class-fields`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-class-fields.html)                                         | `error` | `default`     | style       |
| [`unicorn/prefer-classlist-toggle`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-classlist-toggle.html)                                 | `error` | `default`     | style       |
| [`unicorn/prefer-code-point`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-code-point.html)                                             | `error` | `default`     | pedantic    |
| [`unicorn/prefer-date-now`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-date-now.html)                                                 | `error` | `default`     | pedantic    |
| [`unicorn/prefer-default-parameters`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-default-parameters.html)                             | `error` | `default`     | style       |
| [`unicorn/prefer-dom-node-append`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-dom-node-append.html)                                   | `error` | `default`     | pedantic    |
| [`unicorn/prefer-dom-node-dataset`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-dom-node-dataset.html)                                 | `off`   | `default`     | pedantic    |
| [`unicorn/prefer-dom-node-remove`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-dom-node-remove.html)                                   | `error` | `default`     | pedantic    |
| [`unicorn/prefer-dom-node-text-content`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-dom-node-text-content.html)                       | `error` | `default`     | style       |
| [`unicorn/prefer-event-target`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-event-target.html)                                         | `error` | `default`     | pedantic    |
| [`unicorn/prefer-export-from`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-export-from.html)                                           | `error` | `default`     | style       |
| [`unicorn/prefer-global-this`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-global-this.html)                                           | `off`   | `default`     | style       |
| [`unicorn/prefer-import-meta-properties`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-import-meta-properties.html)                     | `error` | `default`     | pedantic    |
| [`unicorn/prefer-includes`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-includes.html)                                                 | `error` | `default`     | style       |
| [`unicorn/prefer-keyboard-event-key`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-keyboard-event-key.html)                             | `error` | `default`     | style       |
| [`unicorn/prefer-logical-operator-over-ternary`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-logical-operator-over-ternary.html)       | `error` | `default`     | style       |
| [`unicorn/prefer-math-min-max`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-math-min-max.html)                                         | `error` | `default`     | pedantic    |
| [`unicorn/prefer-math-trunc`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-math-trunc.html)                                             | `error` | `default`     | pedantic    |
| [`unicorn/prefer-modern-dom-apis`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-modern-dom-apis.html)                                   | `error` | `default`     | style       |
| [`unicorn/prefer-modern-math-apis`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-modern-math-apis.html)                                 | `error` | `default`     | restriction |
| [`unicorn/prefer-module`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-module.html)                                                     | `error` | `default`     | restriction |
| [`unicorn/prefer-native-coercion-functions`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-native-coercion-functions.html)               | `error` | `default`     | pedantic    |
| [`unicorn/prefer-negative-index`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-negative-index.html)                                     | `error` | `default`     | style       |
| [`unicorn/prefer-node-protocol`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-node-protocol.html)                                       | `error` | `default`     | restriction |
| [`unicorn/prefer-number-coercion`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-number-coercion.html)                                   | —       |               | pedantic    |
| [`unicorn/prefer-number-properties`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-number-properties.html)                               | `error` | `default`     | restriction |
| [`unicorn/prefer-object-from-entries`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-object-from-entries.html)                           | `error` | `default`     | style       |
| [`unicorn/prefer-optional-catch-binding`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-optional-catch-binding.html)                     | `error` | `default`     | style       |
| [`unicorn/prefer-prototype-methods`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-prototype-methods.html)                               | `error` | `default`     | pedantic    |
| [`unicorn/prefer-query-selector`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-query-selector.html)                                     | `error` | `default`     | pedantic    |
| [`unicorn/prefer-reflect-apply`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-reflect-apply.html)                                       | `error` | `default`     | style       |
| [`unicorn/prefer-regexp-test`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-regexp-test.html)                                           | `error` | `default`     | pedantic    |
| [`unicorn/prefer-response-static-json`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-response-static-json.html)                         | `error` | `default`     | style       |
| [`unicorn/prefer-set-has`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-set-has.html)                                                   | `error` | `default`     | perf        |
| [`unicorn/prefer-set-size`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-set-size.html)                                                 | `error` | `default`     | correctness |
| [`unicorn/prefer-single-call`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-single-call.html)                                           | `error` | `default`     | pedantic    |
| [`unicorn/prefer-spread`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-spread.html)                                                     | `error` | `default`     | style       |
| [`unicorn/prefer-string-raw`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-string-raw.html)                                             | `error` | `default`     | style       |
| [`unicorn/prefer-string-replace-all`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-string-replace-all.html)                             | `error` | `default`     | pedantic    |
| [`unicorn/prefer-string-slice`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-string-slice.html)                                         | `error` | `default`     | pedantic    |
| [`unicorn/prefer-string-starts-ends-with`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-string-starts-ends-with.html)                   | `error` | `default`     | correctness |
| [`unicorn/prefer-string-trim-start-end`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-string-trim-start-end.html)                       | `error` | `default`     | style       |
| [`unicorn/prefer-structured-clone`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-structured-clone.html)                                 | `error` | `default`     | style       |
| [`unicorn/prefer-ternary`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-ternary.html)                                                   | `error` | `default`     | style       |
| [`unicorn/prefer-top-level-await`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-top-level-await.html)                                   | `error` | `default`     | pedantic    |
| [`unicorn/prefer-type-error`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-type-error.html)                                             | `error` | `default`     | pedantic    |
| [`unicorn/relative-url-style`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/relative-url-style.html)                                           | `error` | `default`     | style       |
| [`unicorn/require-array-join-separator`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/require-array-join-separator.html)                       | `error` | `default`     | style       |
| [`unicorn/require-module-attributes`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/require-module-attributes.html)                             | `error` | `default`     | style       |
| [`unicorn/require-module-specifiers`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/require-module-specifiers.html)                             | `error` | `default`     | suspicious  |
| [`unicorn/require-number-to-fixed-digits-argument`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/require-number-to-fixed-digits-argument.html) | `error` | `default`     | pedantic    |
| [`unicorn/require-post-message-target-origin`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/require-post-message-target-origin.html)           | `off`   | `default`     | suspicious  |
| [`unicorn/switch-case-braces`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/switch-case-braces.html)                                           | `error` | `default`     | style       |
| [`unicorn/switch-case-break-position`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/switch-case-break-position.html)                           | `error` | `default`     | style       |
| [`unicorn/text-encoding-identifier-case`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/text-encoding-identifier-case.html)                     | `error` | `default`     | style       |
| [`unicorn/throw-new-error`](https://oxc.rs/docs/guide/usage/linter/rules/unicorn/throw-new-error.html)                                                 | `error` | `default`     | style       |

## vitest

| Rule                                                                                                                                                                         | Status  | Enabled by             | Category    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------------------- | ----------- |
| [`vitest/consistent-each-for`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/consistent-each-for.html)                                                                 | —       |                        | style       |
| [`vitest/consistent-test-filename`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/consistent-test-filename.html)                                                       | —       |                        | style       |
| [`vitest/consistent-test-it`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/consistent-test-it.html)                                                                   | —       |                        | style       |
| [`vitest/consistent-vitest-vi`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/consistent-vitest-vi.html)                                                               | —       |                        | style       |
| [`vitest/expect-expect`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/expect-expect.html)                                                                             | `error` | `vitest`               | correctness |
| [`vitest/hoisted-apis-on-top`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/hoisted-apis-on-top.html)                                                                 | `error` | `vitest`               | correctness |
| [`vitest/max-expects`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/max-expects.html)                                                                                 | —       |                        | style       |
| [`vitest/max-nested-describe`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/max-nested-describe.html)                                                                 | —       |                        | style       |
| [`vitest/no-alias-methods`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-alias-methods.html)                                                                       | —       |                        | style       |
| [`vitest/no-commented-out-tests`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-commented-out-tests.html)                                                           | `error` | `vitest`               | suspicious  |
| [`vitest/no-conditional-expect`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-conditional-expect.html)                                                             | `error` | `vitest`               | correctness |
| [`vitest/no-conditional-in-test`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-conditional-in-test.html)                                                           | —       |                        | pedantic    |
| [`vitest/no-conditional-tests`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-conditional-tests.html)                                                               | `error` | `vitest`               | correctness |
| [`vitest/no-disabled-tests`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-disabled-tests.html)                                                                     | `error` | `vitest`               | correctness |
| [`vitest/no-duplicate-hooks`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-duplicate-hooks.html)                                                                   | —       |                        | style       |
| [`vitest/no-focused-tests`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-focused-tests.html)                                                                       | `error` | `vitest`               | correctness |
| [`vitest/no-hooks`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-hooks.html)                                                                                       | —       |                        | style       |
| [`vitest/no-identical-title`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-identical-title.html)                                                                   | —       |                        | style       |
| [`vitest/no-import-node-test`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-import-node-test.html)                                                                 | —       |                        | style       |
| [`vitest/no-importing-vitest-globals`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-importing-vitest-globals.html)                                                 | —       |                        | style       |
| [`vitest/no-interpolation-in-snapshots`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-interpolation-in-snapshots.html)                                             | —       |                        | style       |
| [`vitest/no-large-snapshots`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-large-snapshots.html)                                                                   | —       |                        | style       |
| [`vitest/no-mocks-import`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-mocks-import.html)                                                                         | —       |                        | style       |
| [`vitest/no-restricted-matchers`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-restricted-matchers.html)                                                           | —       |                        | style       |
| [`vitest/no-restricted-vi-methods`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-restricted-vi-methods.html)                                                       | —       |                        | style       |
| [`vitest/no-standalone-expect`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-standalone-expect.html)                                                               | `error` | `vitest`               | correctness |
| [`vitest/no-test-prefixes`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-test-prefixes.html)                                                                       | —       |                        | style       |
| [`vitest/no-test-return-statement`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-test-return-statement.html)                                                       | —       |                        | style       |
| [`vitest/no-unneeded-async-expect-function`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/no-unneeded-async-expect-function.html)                                     | —       |                        | style       |
| [`vitest/padding-around-after-all-blocks`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-after-all-blocks.html)                                         | —       |                        | style       |
| [`vitest/padding-around-after-each-blocks`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-after-each-blocks.html)                                       | —       |                        | style       |
| [`vitest/padding-around-all`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-all.html)                                                                   | —       |                        | style       |
| [`vitest/padding-around-before-all-blocks`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-before-all-blocks.html)                                       | —       |                        | style       |
| [`vitest/padding-around-before-each-blocks`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-before-each-blocks.html)                                     | —       |                        | style       |
| [`vitest/padding-around-describe-blocks`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-describe-blocks.html)                                           | —       |                        | style       |
| [`vitest/padding-around-expect-groups`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-expect-groups.html)                                               | —       |                        | style       |
| [`vitest/padding-around-test-blocks`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/padding-around-test-blocks.html)                                                   | `error` | `opinionated + vitest` | style       |
| [`vitest/prefer-called-exactly-once-with`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-called-exactly-once-with.html)                                         | —       |                        | style       |
| [`vitest/prefer-called-once`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-called-once.html)                                                                   | —       |                        | style       |
| [`vitest/prefer-called-times`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-called-times.html)                                                                 | —       |                        | style       |
| [`vitest/prefer-called-with`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-called-with.html)                                                                   | —       |                        | style       |
| [`vitest/prefer-comparison-matcher`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-comparison-matcher.html)                                                     | —       |                        | style       |
| [`vitest/prefer-describe-function-title`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-describe-function-title.html)                                           | —       |                        | style       |
| [`vitest/prefer-each`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-each.html)                                                                                 | —       |                        | style       |
| [`vitest/prefer-equality-matcher`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-equality-matcher.html)                                                         | —       |                        | style       |
| [`vitest/prefer-expect-assertions`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-expect-assertions.html)                                                       | —       |                        | style       |
| [`vitest/prefer-expect-resolves`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-expect-resolves.html)                                                           | —       |                        | style       |
| [`vitest/prefer-expect-type-of`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-expect-type-of.html)                                                             | —       |                        | style       |
| [`vitest/prefer-hooks-in-order`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-hooks-in-order.html)                                                             | —       |                        | style       |
| [`vitest/prefer-hooks-on-top`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-hooks-on-top.html)                                                                 | —       |                        | style       |
| [`vitest/prefer-import-in-mock`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-import-in-mock.html)                                                             | —       |                        | style       |
| [`vitest/prefer-importing-vitest-globals`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-importing-vitest-globals.html)                                         | —       |                        | style       |
| [`vitest/prefer-lowercase-title`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-lowercase-title.html)                                                           | —       |                        | style       |
| [`vitest/prefer-mock-promise-shorthand`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-mock-promise-shorthand.html)                                             | —       |                        | style       |
| [`vitest/prefer-mock-return-shorthand`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-mock-return-shorthand.html)                                               | —       |                        | style       |
| [`vitest/prefer-snapshot-hint`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-snapshot-hint.html)                                                               | `error` | `vitest`               | correctness |
| [`vitest/prefer-spy-on`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-spy-on.html)                                                                             | —       |                        | style       |
| [`vitest/prefer-strict-boolean-matchers`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-strict-boolean-matchers.html)                                           | —       |                        | style       |
| [`vitest/prefer-strict-equal`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-strict-equal.html)                                                                 | —       |                        | style       |
| [`vitest/prefer-to-be`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-to-be.html)                                                                               | —       |                        | style       |
| [`vitest/prefer-to-be-falsy`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-to-be-falsy.html)                                                                   | —       |                        | style       |
| [`vitest/prefer-to-be-object`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-to-be-object.html)                                                                 | —       |                        | style       |
| [`vitest/prefer-to-be-truthy`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-to-be-truthy.html)                                                                 | —       |                        | style       |
| [`vitest/prefer-to-contain`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-to-contain.html)                                                                     | —       |                        | style       |
| [`vitest/prefer-to-have-been-called-times`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-to-have-been-called-times.html)                                       | —       |                        | style       |
| [`vitest/prefer-to-have-length`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-to-have-length.html)                                                             | —       |                        | style       |
| [`vitest/prefer-todo`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/prefer-todo.html)                                                                                 | —       |                        | style       |
| [`vitest/require-awaited-expect-poll`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/require-awaited-expect-poll.html)                                                 | `error` | `vitest`               | correctness |
| [`vitest/require-hook`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/require-hook.html)                                                                               | —       |                        | style       |
| [`vitest/require-local-test-context-for-concurrent-snapshots`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/require-local-test-context-for-concurrent-snapshots.html) | `error` | `vitest`               | correctness |
| [`vitest/require-mock-type-parameters`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/require-mock-type-parameters.html)                                               | `error` | `vitest`               | correctness |
| [`vitest/require-test-timeout`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/require-test-timeout.html)                                                               | —       |                        | restriction |
| [`vitest/require-to-throw-message`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/require-to-throw-message.html)                                                       | `error` | `vitest`               | correctness |
| [`vitest/require-top-level-describe`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/require-top-level-describe.html)                                                   | —       |                        | style       |
| [`vitest/valid-describe-callback`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/valid-describe-callback.html)                                                         | `error` | `vitest`               | correctness |
| [`vitest/valid-expect`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/valid-expect.html)                                                                               | `error` | `vitest`               | correctness |
| [`vitest/valid-expect-in-promise`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/valid-expect-in-promise.html)                                                         | `error` | `vitest`               | correctness |
| [`vitest/valid-title`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/valid-title.html)                                                                                 | `error` | `vitest`               | correctness |
| [`vitest/warn-todo`](https://oxc.rs/docs/guide/usage/linter/rules/vitest/warn-todo.html)                                                                                     | `error` | `vitest`               | correctness |

## vue

| Rule                                                                                                                                         | Status  | Enabled by | Category    |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------- | ----------- |
| [`vue/component-definition-name-casing`](https://oxc.rs/docs/guide/usage/linter/rules/vue/component-definition-name-casing.html)             | —       |            | style       |
| [`vue/define-emits-declaration`](https://oxc.rs/docs/guide/usage/linter/rules/vue/define-emits-declaration.html)                             | —       |            | style       |
| [`vue/define-props-declaration`](https://oxc.rs/docs/guide/usage/linter/rules/vue/define-props-declaration.html)                             | `error` | `vue`      | style       |
| [`vue/define-props-destructuring`](https://oxc.rs/docs/guide/usage/linter/rules/vue/define-props-destructuring.html)                         | —       |            | style       |
| [`vue/max-props`](https://oxc.rs/docs/guide/usage/linter/rules/vue/max-props.html)                                                           | —       |            | restriction |
| [`vue/next-tick-style`](https://oxc.rs/docs/guide/usage/linter/rules/vue/next-tick-style.html)                                               | `error` | `vue`      | style       |
| [`vue/no-arrow-functions-in-watch`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-arrow-functions-in-watch.html)                       | `error` | `vue`      | correctness |
| [`vue/no-async-in-computed-properties`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-async-in-computed-properties.html)               | `error` | `vue`      | correctness |
| [`vue/no-computed-properties-in-data`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-computed-properties-in-data.html)                 | `error` | `vue`      | correctness |
| [`vue/no-deprecated-data-object-declaration`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-deprecated-data-object-declaration.html)   | `error` | `vue`      | correctness |
| [`vue/no-deprecated-delete-set`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-deprecated-delete-set.html)                             | `error` | `vue`      | correctness |
| [`vue/no-deprecated-destroyed-lifecycle`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-deprecated-destroyed-lifecycle.html)           | `error` | `vue`      | correctness |
| [`vue/no-deprecated-events-api`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-deprecated-events-api.html)                             | `error` | `vue`      | correctness |
| [`vue/no-deprecated-model-definition`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-deprecated-model-definition.html)                 | `error` | `vue`      | correctness |
| [`vue/no-deprecated-props-default-this`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-deprecated-props-default-this.html)             | `error` | `vue`      | correctness |
| [`vue/no-deprecated-vue-config-keycodes`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-deprecated-vue-config-keycodes.html)           | `error` | `vue`      | correctness |
| [`vue/no-dupe-keys`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-dupe-keys.html)                                                     | `error` | `vue`      | correctness |
| [`vue/no-export-in-script-setup`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-export-in-script-setup.html)                           | `error` | `vue`      | correctness |
| [`vue/no-expose-after-await`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-expose-after-await.html)                                   | `error` | `vue`      | correctness |
| [`vue/no-import-compiler-macros`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-import-compiler-macros.html)                           | `error` | `vue`      | restriction |
| [`vue/no-lifecycle-after-await`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-lifecycle-after-await.html)                             | `error` | `vue`      | correctness |
| [`vue/no-multiple-slot-args`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-multiple-slot-args.html)                                   | `warn`  | `vue`      | restriction |
| [`vue/no-required-prop-with-default`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-required-prop-with-default.html)                   | `warn`  | `vue`      | suspicious  |
| [`vue/no-reserved-component-names`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-reserved-component-names.html)                       | `error` | `vue`      | correctness |
| [`vue/no-reserved-keys`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-reserved-keys.html)                                             | `error` | `vue`      | correctness |
| [`vue/no-reserved-props`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-reserved-props.html)                                           | `error` | `vue`      | correctness |
| [`vue/no-shared-component-data`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-shared-component-data.html)                             | `error` | `vue`      | correctness |
| [`vue/no-side-effects-in-computed-properties`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-side-effects-in-computed-properties.html) | `error` | `vue`      | correctness |
| [`vue/no-this-in-before-route-enter`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-this-in-before-route-enter.html)                   | `error` | `vue`      | correctness |
| [`vue/no-watch-after-await`](https://oxc.rs/docs/guide/usage/linter/rules/vue/no-watch-after-await.html)                                     | `error` | `vue`      | correctness |
| [`vue/prefer-import-from-vue`](https://oxc.rs/docs/guide/usage/linter/rules/vue/prefer-import-from-vue.html)                                 | `error` | `vue`      | correctness |
| [`vue/prop-name-casing`](https://oxc.rs/docs/guide/usage/linter/rules/vue/prop-name-casing.html)                                             | `warn`  | `vue`      | style       |
| [`vue/require-default-export`](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-default-export.html)                                 | `error` | `vue`      | suspicious  |
| [`vue/require-default-prop`](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-default-prop.html)                                     | —       |            | style       |
| [`vue/require-direct-export`](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-direct-export.html)                                   | —       |            | style       |
| [`vue/require-prop-type-constructor`](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-prop-type-constructor.html)                   | `error` | `vue`      | correctness |
| [`vue/require-prop-types`](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-prop-types.html)                                         | `warn`  | `vue`      | style       |
| [`vue/require-render-return`](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-render-return.html)                                   | `error` | `vue`      | correctness |
| [`vue/require-slots-as-functions`](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-slots-as-functions.html)                         | `error` | `vue`      | correctness |
| [`vue/require-typed-ref`](https://oxc.rs/docs/guide/usage/linter/rules/vue/require-typed-ref.html)                                           | —       |            | style       |
| [`vue/return-in-computed-property`](https://oxc.rs/docs/guide/usage/linter/rules/vue/return-in-computed-property.html)                       | `error` | `vue`      | correctness |
| [`vue/return-in-emits-validator`](https://oxc.rs/docs/guide/usage/linter/rules/vue/return-in-emits-validator.html)                           | `error` | `vue`      | correctness |
| [`vue/valid-define-emits`](https://oxc.rs/docs/guide/usage/linter/rules/vue/valid-define-emits.html)                                         | `error` | `vue`      | correctness |
| [`vue/valid-define-options`](https://oxc.rs/docs/guide/usage/linter/rules/vue/valid-define-options.html)                                     | `error` | `vue`      | correctness |
| [`vue/valid-define-props`](https://oxc.rs/docs/guide/usage/linter/rules/vue/valid-define-props.html)                                         | `error` | `vue`      | correctness |
| [`vue/valid-next-tick`](https://oxc.rs/docs/guide/usage/linter/rules/vue/valid-next-tick.html)                                               | `error` | `vue`      | correctness |

## @tanstack/query

JS plugin: only the rules this config sets are listed.

| Rule                                            | Status  | Enabled by |
| ----------------------------------------------- | ------- | ---------- |
| `@tanstack/query/exhaustive-deps`               | `error` | `query`    |
| `@tanstack/query/infinite-query-property-order` | `error` | `query`    |
| `@tanstack/query/mutation-property-order`       | `error` | `query`    |
| `@tanstack/query/no-rest-destructuring`         | `warn`  | `query`    |
| `@tanstack/query/no-unstable-deps`              | `error` | `query`    |
| `@tanstack/query/no-void-query-fn`              | `error` | `query`    |
| `@tanstack/query/stable-query-client`           | `error` | `query`    |

## de-morgan

JS plugin: only the rules this config sets are listed.

| Rule                               | Status  | Enabled by |
| ---------------------------------- | ------- | ---------- |
| `de-morgan/no-negated-conjunction` | `error` | `default`  |
| `de-morgan/no-negated-disjunction` | `error` | `default`  |

## e18e

JS plugin: only the rules this config sets are listed.

| Rule                                 | Status  | Enabled by |
| ------------------------------------ | ------- | ---------- |
| `e18e/ban-dependencies`              | `error` | `default`  |
| `e18e/prefer-array-at`               | `error` | `default`  |
| `e18e/prefer-array-fill`             | `error` | `default`  |
| `e18e/prefer-array-from-map`         | `error` | `default`  |
| `e18e/prefer-array-some`             | `error` | `default`  |
| `e18e/prefer-array-to-reversed`      | `error` | `default`  |
| `e18e/prefer-array-to-sorted`        | `error` | `default`  |
| `e18e/prefer-array-to-spliced`       | `error` | `default`  |
| `e18e/prefer-date-now`               | `error` | `default`  |
| `e18e/prefer-includes`               | `error` | `default`  |
| `e18e/prefer-nullish-coalescing`     | `error` | `default`  |
| `e18e/prefer-object-has-own`         | `error` | `default`  |
| `e18e/prefer-regex-test`             | `error` | `default`  |
| `e18e/prefer-slice-over-split-index` | `error` | `default`  |
| `e18e/prefer-spread-syntax`          | `error` | `default`  |
| `e18e/prefer-static-regex`           | `error` | `default`  |
| `e18e/prefer-string-fromcharcode`    | `error` | `default`  |
| `e18e/prefer-throw-if-no-entry`      | `error` | `default`  |
| `e18e/prefer-timer-args`             | `error` | `default`  |
| `e18e/prefer-url-canparse`           | `error` | `default`  |

## perfectionist

JS plugin: only the rules this config sets are listed.

| Rule                               | Status  | Enabled by      |
| ---------------------------------- | ------- | --------------- |
| `perfectionist/sort-exports`       | `error` | `perfectionist` |
| `perfectionist/sort-named-exports` | `error` | `perfectionist` |
| `perfectionist/sort-named-imports` | `error` | `perfectionist` |

## vuejs-accessibility

JS plugin: only the rules this config sets are listed.

| Rule                                                 | Status  | Enabled by |
| ---------------------------------------------------- | ------- | ---------- |
| `vuejs-accessibility/alt-text`                       | `error` | `vue.a11y` |
| `vuejs-accessibility/anchor-has-content`             | `error` | `vue.a11y` |
| `vuejs-accessibility/aria-props`                     | `error` | `vue.a11y` |
| `vuejs-accessibility/aria-role`                      | `error` | `vue.a11y` |
| `vuejs-accessibility/aria-unsupported-elements`      | `error` | `vue.a11y` |
| `vuejs-accessibility/click-events-have-key-events`   | `error` | `vue.a11y` |
| `vuejs-accessibility/form-control-has-label`         | `error` | `vue.a11y` |
| `vuejs-accessibility/heading-has-content`            | `error` | `vue.a11y` |
| `vuejs-accessibility/iframe-has-title`               | `error` | `vue.a11y` |
| `vuejs-accessibility/interactive-supports-focus`     | `error` | `vue.a11y` |
| `vuejs-accessibility/label-has-for`                  | `error` | `vue.a11y` |
| `vuejs-accessibility/media-has-caption`              | `error` | `vue.a11y` |
| `vuejs-accessibility/mouse-events-have-key-events`   | `error` | `vue.a11y` |
| `vuejs-accessibility/no-access-key`                  | `error` | `vue.a11y` |
| `vuejs-accessibility/no-autofocus`                   | `error` | `vue.a11y` |
| `vuejs-accessibility/no-distracting-elements`        | `error` | `vue.a11y` |
| `vuejs-accessibility/no-redundant-roles`             | `error` | `vue.a11y` |
| `vuejs-accessibility/no-static-element-interactions` | `error` | `vue.a11y` |
| `vuejs-accessibility/role-has-required-aria-props`   | `error` | `vue.a11y` |
| `vuejs-accessibility/tabindex-no-positive`           | `warn`  | `vue.a11y` |
