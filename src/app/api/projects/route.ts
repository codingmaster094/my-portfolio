import { NextRequest, NextResponse } from "next/server";
import { unstable_rethrow } from "next/navigation";
import { PROJECTS_DATA } from "@/lib/portfolio-data";
import type { ProjectCategory } from "@/types/portfolio";

const VALID_CATEGORIES = new Set<ProjectCategory>([
  "all",
  "fullstack",
  "shopify",
]);

export async function GET(request: NextRequest) {
  const rawCategory = (
    request.nextUrl.searchParams.get("category") ?? "all"
  ).toLowerCase() as ProjectCategory;

  try {
    if (!VALID_CATEGORIES.has(rawCategory)) {
      return NextResponse.json(
        {
          error:
            "Invalid category filter. Supported values are: all, fullstack, shopify.",
        },
        { status: 400 }
      );
    }

    const filteredProjects =
      rawCategory === "all"
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((project) => project.category === rawCategory);

    return NextResponse.json(
      {
        category: rawCategory,
        total: filteredProjects.length,
        projects: filteredProjects,
      },
      { status: 200 }
    );
  } catch (error) {
    unstable_rethrow(error);
    console.error("[GET /api/projects] Failed to load projects:", error);
    return NextResponse.json(
      { error: "Unable to load portfolio projects." },
      { status: 500 }
    );
  }
}
