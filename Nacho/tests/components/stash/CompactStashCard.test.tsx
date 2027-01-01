import { describe, expect, it, vi } from "vitest";

import { Artifact } from "@interfaces/Artifact";
import CompactStashCard from "@components/stash/CompactStashCard";
import { render } from "@testing-library/react";

vi.mock("@context/modal/ModalContext", () => ({
  useModalContext: () => ({
    toggleAddToQueueModalOpen: vi.fn(),
  }),
}));

vi.mock("@context/search/SearchContext", () => ({
  useSearchContext: () => ({
    setSelectedResult: vi.fn(),
  }),
}));

vi.mock("@components/info_menus/InfoOverlayButton", () => ({
  default: () => <div data-testid="info-overlay" />,
}));

const artifact = {
  video: {
    id: "test-video",
    title: "Test Video",
    thumbnail: "https://example.com/thumbnail.jpg",
    duration: 125,
  },
  id: "artifact-id",
  text: "",
  created_at: "2027-01-01T12:57:55.603-05:00",
  modified_at: "2027-01-01T12:57:55.603-05:00",
} as Artifact;

describe("CompactStashCard", () => {
  it("uses a fixed-height flex layout with a smaller thumbnail", () => {
    const { container } = render(<CompactStashCard data={artifact} />);

    const card = container.querySelector(".MuiCard-root");
    const actionArea = container.querySelector(".MuiCardActionArea-root");
    const media = container.querySelector(".MuiCardMedia-root");
    const content = container.querySelector(".MuiCardContent-root");

    expect(card).toHaveStyle({
      height: "110px",
      overflow: "hidden",
    });
    expect(actionArea).toHaveStyle({
      display: "flex",
    });
    expect(media).toHaveStyle({
      width: "120px",
      minWidth: "120px",
      height: "100%",
      flex: "0 0 120px",
    });
    expect(media).not.toHaveStyle({ width: "150px" });
    expect(content).toHaveStyle({
      flex: "1 1 auto",
      minWidth: "0",
    });
  });
});
