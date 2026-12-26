(() => {
  const fontFamily = "OJMono, Monaco, Consolas, monospace";
  const configured = new WeakSet();

  // Monaco calculates cursor positions from its own font settings.
  async function configureEditor(editor) {
    if (!editor?.updateOptions || configured.has(editor)) return;
    configured.add(editor);

    // Wait for the selected font before Monaco caches its character widths.
    try {
      await document.fonts.load("16px OJMono");
    } catch {
      // The system fonts in the fallback list are still available.
    }
    if (!editor.getDomNode()?.isConnected) return;

    function applyFont() {
      if (editor.getRawOptions().fontFamily !== fontFamily) {
        editor.updateOptions({ fontFamily });
      }
    }

    applyFont();
    editor.onDidChangeConfiguration(applyFont);
  }

  function configureMatijiEditor(editor) {
    if (editor.getDomNode()?.closest(".mon-editor")) {
      configureEditor(editor);
    }
  }

  // Matiji exposes Monaco's editor registry once the first question loads.
  // Nowcoder instead replaces a single editor reference on navigation.
  function findEditors() {
    if (location.hostname.endsWith("nowcoder.com")) {
      configureEditor(window.__ncMonacoEditorApi?.editor);
      return;
    }
    const api = window.monaco?.editor;
    if (!api?.getEditors || !api.onDidCreateEditor || !document.querySelector(".mon-editor .view-lines")) return;
    observer.disconnect();
    // The creation event can fire before the editor has its DOM node.
    api.onDidCreateEditor(editor => requestAnimationFrame(() => configureMatijiEditor(editor)));
    api.getEditors().forEach(configureMatijiEditor);
  }

  const observer = new MutationObserver(findEditors);
  observer.observe(document, {
    childList: true,
    subtree: true
  });
  findEditors();
})();
