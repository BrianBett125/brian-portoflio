export type RemarkNode = {
  type: string;
  children?: RemarkNode[];
};

export default function stripYamlFrontmatter() {
  return (tree: RemarkNode) => {
    if (!tree.children) return;
    tree.children = tree.children.filter((node) => node.type !== "yaml");
  };
}
