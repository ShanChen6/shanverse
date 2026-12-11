import * as React from "react";

import { GamePageSkeleton } from "@/components/common/PageSkeletons";
import { getTranslator } from "@/i18n/server";

// Game pages; the /games list has its own loading shape in (list)/loading.tsx.
export default async function GameLoading() {
  const { t } = await getTranslator();
  return <GamePageSkeleton label={t("common.loadingGames")} />;
}
