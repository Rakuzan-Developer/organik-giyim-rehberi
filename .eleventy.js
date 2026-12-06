module.exports = function (eleventyConfig) {
  // 01, 02 … numaralandırma
  eleventyConfig.addFilter("pad2", (n) => String(n).padStart(2, "0"));

  // Yönetim paneli şablon olarak işlenmez; olduğu gibi kopyalanır
  eleventyConfig.ignores.add("src/admin/**");

  // Olduğu gibi kopyalanacaklar
  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/img": "img" });
  eleventyConfig.addPassthroughCopy({ "src/admin": "admin" });

  return {
    dir: {
      input: "src",
      output: "_site",
    },
  };
};
