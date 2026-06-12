/* Subject: Computational Biology */
StudyHub.add({
  id: "compbio",
  title: "Computational Biology",
  code: "Bioinformatics",
  icon: "🧬",
  color: "#16a34a",
  tagline: "Databases & BLAST, sequence alignment, MSA, molecular evolution and phylogenetics — with worked simulations.",
  intro: "Final exam (per Fabian): Bioinformatics Database & BLAST 20%, Pairwise Alignment (simulation) 30%, MSA 10%, Molecular Evolution 10%, Phylogenetic Analysis (simulation) 30%. The two 30% blocks are simulation/analysis — practise the worked dynamic-programming and UPGMA examples.",
  examInfo: "60% is simulation",
  blueprint: [
    { area: "Bioinformatics Database & BLAST (theory + analysis)", weight: "20%" },
    { area: "Pairwise Sequence Alignment (simulation + analysis)", weight: "30%" },
    { area: "Multiple Sequence Alignment (theory)", weight: "10%" },
    { area: "Molecular Evolution (theory)", weight: "10%" },
    { area: "Phylogenetic Analysis (simulation + analysis)", weight: "30%" }
  ],
  topics: [
    /* 1 Databases & BLAST */
    {
      id: "databases-blast",
      title: "Bioinformatics Databases & BLAST",
      summary: "Primary/secondary/specialized databases, FASTA & GenBank formats, identifiers, and how BLAST works.",
      body:
`:::exam Exam focus (20%)
Theory + analysis. Know **primary vs secondary vs specialized** databases with examples, the **FASTA** and **GenBank** formats and their identifiers, and **BLAST vs Smith-Waterman** (heuristic vs exact).
:::

## What a database is and why we need one

A **database** is a structured, searchable (indexed), periodically updated, cross-referenced collection of information, plus the tools to access/update it. Biology needs them because of the **explosive growth** of sequence/structure/expression data — results are now **submitted directly to databases** rather than only published. Good databases are comprehensive yet easy to search, annotated (but not over-annotated), simply structured, cross-referenced, **minimally redundant**, and allow easy retrieval.

## Types of biological databases

- **Primary** — raw experimental data: sequencing reads, microarray expression, X-ray crystallography. Content controlled by the **submitter**. Examples: **GenBank**, SNP, GEO.
- **Secondary (derivative)** — information **derived** from primary data, controlled by a third party (e.g. NCBI). Examples: **RefSeq**, UniGene, NCBI Protein/Structure, translated protein sequences.
- **Specialized** — one biological domain: HIV, SNPs, HCV.

Key repositories: **NCBI** (hosts GenBank), **INSDC** (collaboration of DDBJ + EMBL-EBI + NCBI), **EMBL**, **NDB** (nucleic-acid 3-D structures).

## Sequence data formats

**FASTA** — a plain-text "flat file"; minimum is a **header line starting with ">"** then the sequence on the following lines. Works for DNA (A/C/G/T) or protein (one letter per amino acid).

~~~text
>X81322.1 E. coli hpcC gene
ATGAGTAAAGAAGGTTTTACCGCCGGTGAT...
~~~

**GenBank flat file** — Title, Header, Sequence, **Feature Table**. Identifiers matter because you need stable references through time:

| Identifier | Meaning |
|---|---|
| **LOCUS** | 10-char name; not stable across databases — poor identifier |
| **ACCESSION** | Stable unique ID; doesn't change on update — **ideal for citation** |
| **VERSION** | Accession + version; tracks updates |
| **GI number** | Integer that **changes every time the sequence changes** |
| **protein_id** | Like nucleotide accession.version, for proteins |

## BLAST — Basic Local Alignment Search Tool

**BLAST** finds regions of **local** similarity between a query and database sequences and reports the **statistical significance** of matches. Uses: **identifying species**, locating protein **domains**, establishing **phylogeny**, **DNA mapping**, and cross-species gene comparison.

**BLAST vs Smith-Waterman:**

- BLAST is a **heuristic** — it seeds on short word matches then extends. It's **fast** but may **miss** the optimal alignment.
- **Smith-Waterman** is a full **dynamic-programming** algorithm — **exact/optimal** (finds matches BLAST can miss) but **slow and memory-heavy**. BLAST's algorithm was actually derived from Smith-Waterman. Hardware (FPGA, SIMD) can speed Smith-Waterman up.

:::tip Similarity vs Identity
**Identity** = exact-character matches between two sequences (gaps not counted), relative to the shorter sequence. **Similarity** = a statistical assessment (often amino-acid) that can infer homology, allowing for conservative substitutions. High similarity ⇒ likely similar function.
:::`,
      flashcards: [
        { q: "Primary vs secondary vs specialized databases?", a: "Primary = raw experimental data (GenBank, GEO), controlled by submitter. Secondary = derived data (RefSeq, UniGene), controlled by a third party. Specialized = one domain (HIV, SNPs)." },
        { q: "What is the minimum structure of a FASTA file?", a: "A header line starting with '>' on line 1, then the sequence beginning on line 2." },
        { q: "ACCESSION vs GI number in GenBank?", a: "ACCESSION is a stable identifier that doesn't change on update (ideal for citation); the GI number is an integer that changes every time the sequence changes." },
        { q: "What does BLAST do?", a: "Finds regions of local similarity between a query and database sequences and computes the statistical significance of matches." },
        { q: "BLAST vs Smith-Waterman?", a: "BLAST is a fast heuristic (seed + extend) that can miss the optimum; Smith-Waterman is exact dynamic programming — optimal but slow/memory-heavy. BLAST was derived from S-W." },
        { q: "Identity vs similarity?", a: "Identity = exact character matches (gaps excluded), relative to the shorter sequence. Similarity = statistical match that can include conservative substitutions and infer homology." }
      ],
      quiz: [
        { q: "GenBank is an example of which database type?", options: ["Secondary", "Primary", "Specialized", "Structural only"], answer: 1, explain: "GenBank holds raw submitted sequences — a primary database." },
        { q: "Which identifier is stable and best for citation?", options: ["LOCUS", "GI number", "ACCESSION", "Version timestamp"], answer: 2, explain: "ACCESSION doesn't change when a record is updated." },
        { q: "Compared with Smith-Waterman, BLAST is:", options: ["Exact but slow", "A faster heuristic that may miss optimal matches", "Unable to find local alignments", "Only for protein structures"], answer: 1, explain: "BLAST trades exactness for speed using word-seed heuristics." },
        { q: "A FASTA header line must begin with:", options: ["#", "@", ">", "//"], answer: 2, explain: "FASTA headers start with the '>' character." }
      ]
    },

    /* 2 Pairwise alignment */
    {
      id: "pairwise-alignment",
      title: "Pairwise Sequence Alignment (Simulation)",
      summary: "Global vs local, scoring, and a fully worked Needleman-Wunsch dynamic-programming example with traceback.",
      body:
`:::exam Exam focus (30% — simulation!)
You'll likely **fill a scoring matrix and trace back** by hand. Memorise the **three steps** (initialise → fill → trace back) and the recurrence. Work the example below until you can reproduce it.
:::

## Why we align sequences

Alignment finds blocks of matching residues to measure **similarity**, which implies **conserved function** and **evolutionary relationship**. It's the key to finding regions of interest, predicting function, and evaluating evolution.

## Global vs local

- **Global alignment (Needleman-Wunsch)** — aligns the **entire** length of both sequences end-to-end. Best when sequences are similar and of comparable length.
- **Local alignment (Smith-Waterman)** — finds the **best-matching sub-region**. Best when sequences differ in length or share only a conserved domain. (In Smith-Waterman, negative cell values are reset to **0**, and traceback starts at the **highest** score.)

## Alignment elements & scoring

Three outcomes per column: **match**, **mismatch**, **gap** (insertion/deletion). A simple scheme: match **+1**, mismatch **−1**, gap **−1** (or **−2**). Some substitutions are more acceptable than others — hence substitution matrices (BLOSUM/PAM for proteins).

## The dynamic-programming algorithm (3 steps)

1. **Initialise** the matrix (first row/column = cumulative gap penalties).
2. **Fill** each cell using the recurrence.
3. **Trace back** from the corner (global) or highest score (local) to read the alignment.

**Recurrence (Needleman-Wunsch, global):**

~~~text
F(i,j) = max {
    F(i-1, j-1) + s(xi, yj)   // diagonal: match/mismatch
    F(i-1, j)   + gap         // up:   gap in the top sequence
    F(i,   j-1) + gap         // left: gap in the side sequence
}
~~~

## Worked example

Align **X = GATTACA** is long; use a short pair: **X = GCATGCU**, **Y = GATTACA**. Scoring: match **+1**, mismatch **−1**, gap **−1**. Let's do a cleaner short case:

**Sequences:** A = "GATTA", B = "GATA". Match +1, mismatch −1, gap −1.

**Initialised matrix** (row/col 0 = gap penalties):

| | – | G | A | T | A |
|---|---|---|---|---|---|
| **–** | 0 | -1 | -2 | -3 | -4 |
| **G** | -1 |  |  |  |  |
| **A** | -2 |  |  |  |  |
| **T** | -3 |  |  |  |  |
| **T** | -4 |  |  |  |  |
| **A** | -5 |  |  |  |  |

**Filled matrix** (each cell = max of diagonal+score, up−1, left−1):

| | – | G | A | T | A |
|---|---|---|---|---|---|
| **–** | 0 | -1 | -2 | -3 | -4 |
| **G** | -1 | **1** | 0 | -1 | -2 |
| **A** | -2 | 0 | **2** | 1 | 0 |
| **T** | -3 | -1 | 1 | **3** | 2 |
| **T** | -4 | -2 | 0 | **2** | 2 |
| **A** | -5 | -3 | -1 | 1 | **3** |

**Traceback** from bottom-right (score **3**) following the path that produced each max (diagonal = align, up = gap in B, left = gap in A):

~~~text
A: G A T T A
B: G A T - A
   | | |   |
score = +1+1+1-1+1 = 3
~~~

So the optimal global alignment inserts one gap in B at the second T. **Final score = 3.**

:::tip Exam tips for the simulation
- Always write the **scoring scheme** you're using at the top.
- Fill **left-to-right, top-to-bottom**; keep arrows for the direction of each max.
- **Global:** start traceback at the **corner**. **Local:** start at the **highest** cell and stop at the first 0.
- Diagonal ⇒ align two residues; up/left ⇒ a gap.
:::`,
      flashcards: [
        { q: "Global vs local alignment algorithms?", a: "Global = Needleman-Wunsch (aligns entire sequences end-to-end). Local = Smith-Waterman (best-matching sub-region; resets negatives to 0, traces from highest score)." },
        { q: "The three steps of the dynamic-programming alignment?", a: "1) Initialise the matrix (gap penalties in row/col 0), 2) Fill each cell with the recurrence (max of diagonal/up/left), 3) Trace back to read the alignment." },
        { q: "Write the Needleman-Wunsch recurrence.", a: "F(i,j) = max{ F(i-1,j-1)+s(xi,yj), F(i-1,j)+gap, F(i,j-1)+gap }." },
        { q: "In traceback, what do diagonal vs up/left moves mean?", a: "Diagonal = align the two residues (match/mismatch); up or left = insert a gap in one sequence." },
        { q: "Where does traceback start for global vs local alignment?", a: "Global: bottom-right corner cell. Local: the highest-scoring cell anywhere, stopping at the first 0." },
        { q: "What's the difference between Smith-Waterman and Needleman-Wunsch in cell values?", a: "Smith-Waterman clamps negative cell scores to 0 (local); Needleman-Wunsch allows negatives (global)." }
      ],
      quiz: [
        { q: "Needleman-Wunsch produces which kind of alignment?", options: ["Local", "Global (end-to-end)", "Heuristic seed-and-extend", "Multiple"], answer: 1, explain: "Needleman-Wunsch is the global dynamic-programming alignment." },
        { q: "A diagonal move during traceback corresponds to:", options: ["A gap in sequence A", "A gap in sequence B", "Aligning two residues (match/mismatch)", "Resetting to zero"], answer: 2, explain: "Diagonal means both residues are aligned in that column." },
        { q: "Smith-Waterman (local) differs by:", options: ["Allowing negative scores", "Clamping negative cell scores to 0 and tracing from the max", "Ignoring gaps", "Only working on protein"], answer: 1, explain: "Local alignment resets negatives to 0 and starts traceback at the highest score." },
        { q: "First row/column of a global DP matrix is initialised with:", options: ["All zeros", "Cumulative gap penalties", "Match scores", "Random values"], answer: 1, explain: "The borders accumulate the gap penalty (e.g. 0,-1,-2,...)." }
      ]
    },

    /* 3 MSA */
    {
      id: "msa",
      title: "Multiple Sequence Alignment (Theory)",
      summary: "Aligning 3+ sequences to find conserved blocks; importance for phylogenetics; gaps as indels.",
      body:
`:::exam Exam focus (10% theory)
Know what MSA is, **why it's the foundation of a reliable phylogenetic tree**, and what gaps signify.
:::

## What MSA is

**Multiple Sequence Alignment** aligns **three or more** sequences simultaneously to identify **blocks of conserved residues** across all of them. It is the **single most important step** in building a reliable phylogenetic tree — a poor alignment gives a wrong tree.

## Key points

- **Gaps** in an MSA indicate sequence that was **gained or lost** (insertions/deletions, "indels") during evolution.
- A **good alignment** has **fewer / shorter gaps** and clear conserved columns.
- There are no fixed rules for trimming; the user applies **judgment**. If the alignment is **ambiguous at the ends**, the ends can be removed.
- When using protein-coding genes, it's preferable to align the **protein** sequences (then map back), because amino acids carry more information and avoid codon-bias artefacts.

## Why it's hard / how it's done

Optimal exact MSA is computationally explosive (DP cost grows with the number of sequences), so practical tools use **progressive** alignment (align the most similar pair first, then add sequences guided by a guide tree) — e.g. ClustalW, MUSCLE, MAFFT. This is why alignment quality directly limits tree reliability.

:::key Remember
MSA → conserved blocks → input to phylogenetics. Quality of the MSA is the key determinant of tree reliability.
:::`,
      flashcards: [
        { q: "What is multiple sequence alignment (MSA)?", a: "Aligning three or more sequences at once to identify blocks of conserved residues across all of them." },
        { q: "Why is MSA important for phylogenetics?", a: "It's the most important step in building a reliable phylogenetic tree — alignment quality directly determines tree reliability." },
        { q: "What do gaps in an MSA represent?", a: "Insertions or deletions (indels) — sequence gained or lost during evolution." },
        { q: "What makes a 'good' MSA?", a: "Fewer/shorter gaps and clear conserved columns; ambiguous ends may be trimmed by judgment." },
        { q: "Why align protein rather than nucleotide sequences for coding genes?", a: "Amino acids have 20 states (more information), better substitution matrices, and avoid codon-bias inflation of variation." }
      ],
      quiz: [
        { q: "MSA aligns:", options: ["Exactly two sequences", "Three or more sequences simultaneously", "A sequence to itself", "Structures only"], answer: 1, explain: "MSA handles 3+ sequences at once." },
        { q: "Gaps in an alignment indicate:", options: ["Sequencing noise only", "Insertions/deletions (indels) during evolution", "Mismatches", "Conserved residues"], answer: 1, explain: "Gaps represent sequence gained or lost — indels." },
        { q: "Alignment quality matters most because it determines:", options: ["Database size", "The reliability of the phylogenetic tree", "FASTA formatting", "BLAST speed"], answer: 1, explain: "A good tree depends on a good underlying MSA." }
      ]
    },

    /* 4 Molecular evolution */
    {
      id: "molecular-evolution",
      title: "Molecular Evolution (Theory)",
      summary: "Darwinian vs neutral theory, mutation types, Ka/Ks, sources of variation, selective sweeps.",
      body:
`:::exam Exam focus (10% theory)
Contrast **Darwinian natural selection** with the **neutral theory** (genetic drift), classify **mutations**, and explain **Ka/Ks** as a selection signal.
:::

## Two theories of evolution

- **Darwinian (natural selection):** variation exists; resources are limited → competition; individuals with **favourable variations survive and reproduce**. New mutations arise independent of need; evolution proceeds by **fixing beneficial mutations**.
- **Neutral theory (Kimura, 1968):** most molecular-level changes are **not** driven by selection but by **random fixation of selectively neutral/near-neutral alleles** — i.e. **genetic drift** plays a major role. Evolution is "descent with modification" from the **last universal common ancestor (LUCA)**.

## Mutations

By **scale:** point mutation (one nucleotide), frameshift (shifts the reading frame), chromosomal (insertion/deletion/inversion/duplication/translocation).

By **effect on protein** (point mutations): **missense** (changes an amino acid), **nonsense** (creates a stop codon), **silent** (no amino-acid change).

By **base change:** **transition** (purine↔purine or pyrimidine↔pyrimidine) vs **transversion** (purine↔pyrimidine).

## Synonymous vs non-synonymous & Ka/Ks

- **Synonymous (Ks)** substitution — does **not** change the amino acid.
- **Non-synonymous (Ka)** substitution — **does** change the amino acid.
- The **Ka/Ks ratio** measures selection: **Ka/Ks ≈ 1** → neutral; **< 1** → purifying (negative) selection; **> 1** → **positive selection** (e.g. abalone sperm proteins showed Ka/Ks 1.36–5.15). The McDonald-Kreitman test compares within- vs between-species ratios.

## Sources of variation & frequency change

Four molecular sources of variation: **mutation, recombination, gene flow, creation of new genes** (gene duplication, exon shuffling, fusion/fission, horizontal transfer; de novo from noncoding DNA). Duplicated genes have three fates: **pseudogenization, neofunctionalization, subfunctionalization**.

Factors changing allele frequency (microevolution): **mutation, migration (gene flow), natural selection, genetic drift, non-random mating**. A strongly favourable mutation can be fixed rapidly (**selective sweep**), dragging neighbouring sequence along (**genetic hitchhiking**).

:::tip Ka/Ks one-liner
Ka/Ks > 1 → positive (adaptive) selection; = 1 → neutral; < 1 → purifying selection.
:::`,
      flashcards: [
        { q: "Darwinian vs neutral theory of evolution?", a: "Darwinian: selection fixes beneficial mutations. Neutral (Kimura): most molecular changes are random fixation of neutral alleles via genetic drift." },
        { q: "Classify point mutations by effect on the protein.", a: "Missense (changes an amino acid), nonsense (introduces a stop codon), silent (no amino-acid change)." },
        { q: "Transition vs transversion?", a: "Transition = purine↔purine or pyrimidine↔pyrimidine. Transversion = purine↔pyrimidine." },
        { q: "Synonymous (Ks) vs non-synonymous (Ka) substitution?", a: "Ks doesn't change the amino acid; Ka does change it." },
        { q: "Interpret Ka/Ks ratios.", a: "≈1 neutral; <1 purifying/negative selection; >1 positive (adaptive) selection." },
        { q: "What are a selective sweep and genetic hitchhiking?", a: "Selective sweep = rapid fixation of a strongly advantageous mutation; hitchhiking = neighbouring sequences rise in frequency due to proximity to it." },
        { q: "Three fates of a duplicated gene?", a: "Pseudogenization (loss of function), neofunctionalization (new function), subfunctionalization (split of the original function)." }
      ],
      quiz: [
        { q: "The neutral theory emphasises which force in molecular evolution?", options: ["Natural selection only", "Genetic drift (random fixation of neutral alleles)", "Gene flow only", "Non-random mating"], answer: 1, explain: "Kimura's neutral theory highlights random drift of neutral/near-neutral alleles." },
        { q: "A point mutation that introduces a stop codon is:", options: ["Silent", "Missense", "Nonsense", "Transversion"], answer: 2, explain: "Nonsense mutations create premature stop codons." },
        { q: "Ka/Ks > 1 indicates:", options: ["Neutral evolution", "Purifying selection", "Positive (adaptive) selection", "No mutation"], answer: 2, explain: "Excess non-synonymous over synonymous change signals positive selection." },
        { q: "Which is NOT one of the four molecular sources of variation?", options: ["Mutation", "Recombination", "Gene flow", "Bootstrapping"], answer: 3, explain: "Bootstrapping is a tree-reliability method, not a source of variation. The four are mutation, recombination, gene flow, new-gene creation." }
      ]
    },

    /* 5 Phylogenetics */
    {
      id: "phylogenetics",
      title: "Phylogenetic Analysis (Simulation)",
      summary: "Tree anatomy, construction methods (UPGMA, NJ, MP, ML), a worked UPGMA clustering, and bootstrapping.",
      body:
`:::exam Exam focus (30% — simulation!)
Expect to **build a tree from a distance matrix (UPGMA)** and/or reason about methods. Know tree anatomy, the four methods (distance vs character based), and **bootstrapping** for reliability. Work the UPGMA example below.
:::

## What phylogenetics is

**Phylogenetics** studies evolutionary relationships among organisms. **Molecular phylogenetics** uses DNA/protein sequence change over time to infer relationships among homologous genes/proteins, reconstructed as a **phylogenetic tree**.

## Tree anatomy

A tree is a branching diagram of **nodes** and **branches**; its branching pattern is the **topology**.

- **Terminal nodes (leaves) = OTUs** (Operational Taxonomic Units) — the actual species/sequences compared.
- **Internal nodes = HTUs** (Hypothetical Taxonomic Units) — inferred common ancestors.
- One branch connects exactly two nodes.

Assumptions: sequences are **homologous** (common ancestry) and each position **evolved independently**; MSA quality is critical.

## The 5 construction steps

1. Select an appropriate **molecular marker** (gene/protein/mtDNA). Proteins are often preferred: 20 states vs 4 (less chance of matching by chance), better substitution matrices, no codon-bias inflation. Slow-evolving genes → distant species; fast-evolving → recent.
2. **Multiple sequence alignment.**
3. Select a **model of evolution** (nucleotide: Jukes-Cantor 1-param, Kimura 2-param, Felsenstein, HKY; protein: Dayhoff/PAM, JTT, WAG, LG).
4. **Construct** the tree.
5. **Assess reliability** (bootstrapping).

## Construction methods

| Type | Methods |
|---|---|
| **Distance-based** | **UPGMA** (sequential clustering, assumes a molecular clock), **Neighbor-Joining (NJ)** |
| **Character-based (discrete)** | **Maximum Parsimony (MP)** (fewest changes), **Maximum Likelihood (ML)** (most probable tree under a model) |

## Worked UPGMA

Distance matrix for A, B, C, D:

| | A | B | C | D |
|---|---|---|---|---|
| **A** | 0 | 2 | 6 | 6 |
| **B** | 2 | 0 | 6 | 6 |
| **C** | 6 | 6 | 0 | 4 |
| **D** | 6 | 6 | 4 | 0 |

**Step 1 — smallest distance** is A–B = 2. Cluster **(A,B)**; join them at height **2/2 = 1**.

**Step 2 — recompute** distances from (A,B) to others (average): to C = (6+6)/2 = 6; to D = (6+6)/2 = 6.

| | (AB) | C | D |
|---|---|---|---|
| **(AB)** | 0 | 6 | 6 |
| **C** | 6 | 0 | 4 |
| **D** | 6 | 4 | 0 |

**Step 3 — smallest** is C–D = 4. Cluster **(C,D)** at height **4/2 = 2**.

**Step 4 — last join** (AB)–(CD) = 6 → join at height **6/2 = 3**.

**Resulting tree:** ((A,B):1, (C,D):2):3 — A and B are closest sisters; C and D are sisters; the two pairs join at the root.

~~~text
        ___ A
   ____|___ B        (join height 1)
  |
--|         ___ C
  |________|___ D    (join height 2)
            (pairs unite at height 3)
~~~

## Reliability — bootstrapping

**Bootstrapping** repeatedly **resamples columns of the alignment with replacement** to create many pseudo-datasets, builds a tree for each, and counts how often each clade appears. High bootstrap values (e.g. >70–95%) mean that branch is well-supported.

:::tip UPGMA recipe
Find the smallest distance → merge that pair (branch height = distance/2) → recompute distances to the new cluster as the **average** → repeat until one tree remains. UPGMA assumes a constant rate (molecular clock); NJ does not.
:::`,
      flashcards: [
        { q: "OTU vs HTU on a phylogenetic tree?", a: "OTU = operational taxonomic unit, the terminal leaves (actual species/sequences). HTU = hypothetical taxonomic unit, the internal nodes (inferred ancestors)." },
        { q: "Distance-based vs character-based tree methods?", a: "Distance: UPGMA, Neighbor-Joining (use a distance matrix). Character-based: Maximum Parsimony (fewest changes), Maximum Likelihood (most probable under a model)." },
        { q: "Outline the UPGMA algorithm.", a: "Repeatedly merge the closest pair (branch height = distance/2), then recompute distances to the new cluster as the average; repeat until one tree remains. Assumes a molecular clock." },
        { q: "What does bootstrapping assess and how?", a: "Tree reliability: resample alignment columns with replacement, rebuild many trees, and count how often each clade recurs; high % = well-supported branch." },
        { q: "The five steps of building a phylogenetic tree?", a: "1) choose marker, 2) MSA, 3) choose evolution model, 4) construct tree, 5) assess reliability (bootstrap)." },
        { q: "Why prefer protein over nucleotide markers?", a: "20 character states vs 4 (less chance match), better substitution matrices, and no codon-bias inflation of variation." },
        { q: "UPGMA vs Neighbor-Joining key assumption?", a: "UPGMA assumes a constant evolutionary rate (molecular clock); NJ does not require it." }
      ],
      quiz: [
        { q: "In UPGMA, when you merge two taxa at distance d, the branch height is:", options: ["d", "d/2", "2d", "0"], answer: 1, explain: "UPGMA places the node at half the distance, d/2." },
        { q: "Maximum Parsimony selects the tree that:", options: ["Has the most branches", "Requires the fewest evolutionary changes", "Has the longest branches", "Maximises gaps"], answer: 1, explain: "Parsimony minimises the total number of character changes." },
        { q: "Internal nodes of a tree represent:", options: ["OTUs (observed taxa)", "HTUs (hypothetical ancestors)", "Gaps", "Bootstrap values"], answer: 1, explain: "Internal nodes are inferred common ancestors — HTUs." },
        { q: "Bootstrapping resamples:", options: ["Whole genomes", "Alignment columns with replacement", "Random species", "Database accessions"], answer: 1, explain: "It resamples alignment positions with replacement to test branch support." },
        { q: "Which method assumes a molecular clock (constant rate)?", options: ["Neighbor-Joining", "Maximum Likelihood", "UPGMA", "Maximum Parsimony"], answer: 2, explain: "UPGMA assumes a uniform evolutionary rate." }
      ]
    },

    /* 6 practice */
    {
      id: "practice",
      title: "Exam Strategy & Practice Checklist",
      summary: "How the 100% splits, what to drill, and a final self-check before the exam.",
      body:
`## How the marks split

| Block | Weight | Type | Drill this |
|---|---|---|---|
| Database & BLAST | 20% | Theory + analysis | DB types, FASTA/GenBank IDs, BLAST vs S-W |
| Pairwise alignment | **30%** | **Simulation** | Fill + traceback a DP matrix |
| MSA | 10% | Theory | Why MSA → tree; gaps = indels |
| Molecular evolution | 10% | Theory | Neutral theory, mutations, Ka/Ks |
| Phylogenetics | **30%** | **Simulation** | Build a tree (UPGMA) + bootstrap |

**60% of the exam is hands-on simulation** (alignment + phylogenetics). Spend most practice time there.

## Drill plan

- Re-do the **Needleman-Wunsch** worked example with a new pair of 5-letter sequences. Then do a **Smith-Waterman** (clamp negatives to 0).
- Re-do the **UPGMA** example with a fresh 4×4 distance matrix. Practise the **average** recomputation step.
- Write the **Ka/Ks** interpretations and the **three database types** from memory.
- Be able to explain **bootstrapping** in two sentences.

## Final self-check

- [ ] I can state the DP recurrence and the 3 steps.
- [ ] I can do a global and a local alignment with traceback.
- [ ] I can build a UPGMA tree from a distance matrix and give branch heights.
- [ ] I can list distance- vs character-based methods.
- [ ] I can define OTU/HTU, homology, and bootstrapping.
- [ ] I can contrast Darwinian and neutral theory and interpret Ka/Ks.

:::tip On the day
Show your working in the simulations — partial credit is given for a correctly initialised/filled matrix even if the final traceback slips. Label your scoring scheme.
:::`,
      flashcards: [
        { q: "What fraction of the CompBio final is simulation?", a: "60% — pairwise alignment (30%) and phylogenetic analysis (30%) are both simulation/analysis." },
        { q: "Two simulations to drill hardest?", a: "Needleman-Wunsch/Smith-Waterman alignment with traceback, and UPGMA tree building from a distance matrix." }
      ],
      quiz: [
        { q: "Which two blocks are simulation-heavy and worth 30% each?", options: ["Database & MSA", "Pairwise alignment & Phylogenetics", "Molecular evolution & BLAST", "MSA & Molecular evolution"], answer: 1, explain: "Pairwise alignment and phylogenetic analysis are the two 30% simulation blocks." }
      ]
    }
  ]
});
