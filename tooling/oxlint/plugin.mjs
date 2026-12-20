import noArrayFilterMap from "./rules/no-array-filter-map.mjs";
import noAtomImport from "./rules/no-atom-import.mjs";
import noBarrelFile from "./rules/no-barrel-file.mjs";
import noBaseUiOutsideUi from "./rules/no-base-ui-outside-ui.mjs";
import noComments from "./rules/no-comments.mjs";
import noConditionalSpread from "./rules/no-conditional-spread.mjs";
import noModuleMocking from "./rules/no-module-mocking.mjs";
import noNativePrimitives from "./rules/no-native-primitives.mjs";
import noReflectApply from "./rules/no-reflect-apply.mjs";
import noReflectGet from "./rules/no-reflect-get.mjs";
import noUnknownTypeAliases from "./rules/no-unknown-type-aliases.mjs";
import paddedIf from "./rules/padded-if.mjs";

export default {
  meta: { name: "zstack" },
  rules: {
    "no-array-filter-map": noArrayFilterMap,
    "no-atom-import": noAtomImport,
    "no-barrel-file": noBarrelFile,
    "no-base-ui-outside-ui": noBaseUiOutsideUi,
    "no-comments": noComments,
    "no-conditional-spread": noConditionalSpread,
    "no-module-mocking": noModuleMocking,
    "no-native-primitives": noNativePrimitives,
    "no-reflect-apply": noReflectApply,
    "no-reflect-get": noReflectGet,
    "no-unknown-type-aliases": noUnknownTypeAliases,
    "padded-if": paddedIf,
  },
};
