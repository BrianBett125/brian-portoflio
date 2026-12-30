import stripYamlFrontmatter, { type RemarkNode } from "../lib/remark-strip-frontmatter";

describe("stripYamlFrontmatter", () => {
  test("removes YAML frontmatter nodes before MDX is rendered", () => {
    const body: RemarkNode = { type: "heading" };
    const tree: RemarkNode = {
      type: "root",
      children: [
        { type: "yaml" },
        body,
      ],
    };

    stripYamlFrontmatter()(tree);

    expect(tree.children).toEqual([body]);
  });

  test("leaves MDX body nodes alone when no frontmatter is present", () => {
    const heading: RemarkNode = { type: "heading" };
    const paragraph: RemarkNode = { type: "paragraph" };
    const tree: RemarkNode = { type: "root", children: [heading, paragraph] };

    stripYamlFrontmatter()(tree);

    expect(tree.children).toEqual([heading, paragraph]);
  });
});
