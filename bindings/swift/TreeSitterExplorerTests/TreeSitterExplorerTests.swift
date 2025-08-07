import XCTest
import SwiftTreeSitter
import TreeSitterExplorer

final class TreeSitterExplorerTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_explorer())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Explorer grammar")
    }
}
