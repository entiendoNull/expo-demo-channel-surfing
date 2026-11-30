const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");

const gestureHandlerComponents = [
  "Pressable",
  "FlatList",
  "ScrollView",
  "SectionList",
  "TouchableOpacity",
  "TouchableHighlight",
  "TouchableWithoutFeedback",
  "TouchableNativeFeedback",
];

module.exports = defineConfig([
  expoConfig,
  { ignores: ["dist/*", ".expo/*"] },
  {
    rules: {
      "react/no-multi-comp": ["error", { ignoreStateless: false }],
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "react-native",
              importNames: gestureHandlerComponents,
              message: "Import this from react-native-gesture-handler.",
            },
          ],
        },
      ],
    },
  },
]);
