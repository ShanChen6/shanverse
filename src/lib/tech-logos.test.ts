import assert from "node:assert/strict";
import test from "node:test";

import { normalizeTech, techLogo } from "./tech-logos";

test("spellings of one technology fold into one display name", () => {
	for (const value of ["NextJS", "next.js", " Next "]) assert.equal(normalizeTech(value), "Next.js");
	assert.equal(normalizeTech("tailwind"), "Tailwind CSS");
	assert.equal(normalizeTech("Postgres"), "PostgreSQL");
	assert.equal(normalizeTech(" Some New Tool "), "Some New Tool");
});

test("logos resolve by any spelling, and unknown or logo-less names get none", () => {
	assert.equal(techLogo("reactjs"), "/tech/react.svg");
	assert.equal(techLogo("Git"), "/tech/git.svg");
	assert.equal(techLogo("Unknown"), null);
});
