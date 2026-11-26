import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import c from 'highlight.js/lib/languages/c';
import cpp from 'highlight.js/lib/languages/cpp';
import java from 'highlight.js/lib/languages/java';
import javascript from 'highlight.js/lib/languages/javascript';
import json from 'highlight.js/lib/languages/json';
import python from 'highlight.js/lib/languages/python';
import rust from 'highlight.js/lib/languages/rust';
import sql from 'highlight.js/lib/languages/sql';
import typescript from 'highlight.js/lib/languages/typescript';
import yaml from 'highlight.js/lib/languages/yaml';

hljs.registerLanguage('bash', bash);
hljs.registerLanguage('shell', bash);
hljs.registerLanguage('c', c);
hljs.registerLanguage('cpp', cpp);
hljs.registerLanguage('java', java);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('js', javascript);
hljs.registerLanguage('json', json);
hljs.registerLanguage('python', python);
hljs.registerLanguage('py', python);
hljs.registerLanguage('rust', rust);
hljs.registerLanguage('sql', sql);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('ts', typescript);
hljs.registerLanguage('yaml', yaml);

// highlight.js has no Lean grammar, so this is a small one: comments, strings, numbers, keywords, tactics.
hljs.registerLanguage('lean', (h) => ({
  name: 'Lean',
  keywords: {
    keyword:
      'theorem lemma def example abbrev instance structure class inductive where with match fun let have show from ' +
      'by at in if then else do return open import namespace section end variable universe deriving ' +
      'termination_by decreasing_by noncomputable private protected calc',
    built_in:
      'intro intros exact apply refine rw rwa simp simp_all simpa omega decide norm_num linarith nlinarith ring ring_nf ' +
      'field_simp positivity aesop induction cases rcases obtain use constructor left right exists ext funext ' +
      'contradiction exfalso trivial rfl assumption specialize unfold push_neg by_contra by_cases interval_cases ' +
      'gcongr norm_cast exact_mod_cast push_cast congr subst symm sorry',
    type: 'Nat Int Rat Real Complex List Finset Set Prop Type Bool Fin',
    literal: 'True False true false',
  },
  contains: [
    h.COMMENT('--', '$'),
    h.COMMENT('/-', '-/'),
    h.QUOTE_STRING_MODE,
    h.C_NUMBER_MODE,
  ],
}));

/** Highlight every fenced code block inside an element. */
export function highlightWithin(root: HTMLElement): void {
  root.querySelectorAll<HTMLElement>('pre code').forEach((block) => {
    const language = [...block.classList].find((name) => name.startsWith('language-'))?.slice('language-'.length);
    if (language && hljs.getLanguage(language)) hljs.highlightElement(block);
    const pre = block.parentElement;
    if (pre && language) pre.dataset.language = language;
  });
}
