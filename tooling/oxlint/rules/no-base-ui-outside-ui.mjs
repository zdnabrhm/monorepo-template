const filePath = (context) => String(context.filename ?? "").replaceAll("\\", "/");

const RESTRICTED_PREFIXES = ["@base-ui/react", "@ui-sdk/", "@shadcn/react"];

const noBaseUiOutsideUi = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Only the UI primitives layer (packages/ui/ or src/components/) may import @base-ui/react, @ui-sdk/*, or @shadcn/react.",
    },
    messages: {
      noBaseUiOutsideUi:
        "Import UI primitives through your shared UI wrapper. Only packages/ui/ or src/components/ may import @base-ui/react, @ui-sdk/*, or @shadcn/react.",
    },
    schema: [],
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        const source = node.source?.value;

        if (
          typeof source !== "string" ||
          !RESTRICTED_PREFIXES.some((prefix) => source.startsWith(prefix))
        ) {
          return;
        }

        const file = filePath(context);

        if (file.includes("/packages/ui/") || file.includes("/src/components/")) return;

        context.report({ node, messageId: "noBaseUiOutsideUi" });
      },
    };
  },
};

export default noBaseUiOutsideUi;
