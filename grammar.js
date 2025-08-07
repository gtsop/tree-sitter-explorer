/**
 * @file Syntax for the explorer view of unlazy.vim
 * @author George Tsopanoglou <gtsop+github@protonmail.com>
 * @license AGPLv3
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "explorer",

  rules: {
    source_file: $ => repeat(
      choice(
        $.directory,
        $.file
      )
    ),

    directory: _ => /.+\//,
    file: _ => /.+/
  }
});
