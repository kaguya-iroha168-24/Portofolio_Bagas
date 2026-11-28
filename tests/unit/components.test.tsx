import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { useState } from "react";
import { PortfolioTabs } from "@/components/sections/PortfolioTabs";
import { FaqSection } from "@/components/sections/FaqSection";
import { ThreeDFolders, type PortfolioTabKey } from "@/components/sections/ThreeDFolders";
import { ModalLightbox } from "@/components/ui/ModalLightbox";

function PortfolioTabsHarness() {
  const [tab, setTab] = useState<PortfolioTabKey>("projects");
  return (
    <MemoryRouter>
      <PortfolioTabs
        activeTab={tab}
        onChangeTab={setTab}
        onOpenLightbox={() => {}}
      />
    </MemoryRouter>
  );
}

describe("Critical interactive components", () => {
  it("switches all 4 Portfolio Hub tabs cleanly", async () => {
    const user = userEvent.setup();
    render(<PortfolioTabsHarness />);

    expect(screen.getByRole("tab", { name: /Projects/i })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    await user.click(screen.getByRole("tab", { name: /Certificates/i }));
    expect(screen.getByText(/Meta Front-End Developer/i)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Awards/i }));
    expect(screen.getByText(/GEMASTIK/i)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Tech Stack/i }));
    expect(screen.getByText("Three.js")).toBeInTheDocument();
  });

  it("toggles FAQ accordion items with proper aria-expanded state", async () => {
    const user = userEvent.setup();
    render(<FaqSection />);

    const buttons = screen.getAllByRole("button");
    expect(buttons[0]).toHaveAttribute("aria-expanded", "true");
    expect(buttons[1]).toHaveAttribute("aria-expanded", "false");

    await user.click(buttons[1]!);
    expect(buttons[1]).toHaveAttribute("aria-expanded", "true");
    expect(buttons[0]).toHaveAttribute("aria-expanded", "false");
  });

  it("opens 3D folder fan state and triggers lightbox preview", async () => {
    const user = userEvent.setup();
    const onSelectTab = vi.fn();
    const onOpenLightbox = vi.fn();
    render(
      <ThreeDFolders onSelectTab={onSelectTab} onOpenLightbox={onOpenLightbox} />
    );

    const folder = screen.getByTestId("glass-folder-projects");
    expect(folder).toHaveAttribute("data-open", "false");

    const toggleBtn = screen.getByRole("button", {
      name: /Buka atau tutup kipas folder Projects/i,
    });
    await user.click(toggleBtn);
    expect(folder).toHaveAttribute("data-open", "true");

    const firstMiniCard = screen.getAllByRole("button", { name: /Pratinjau cepat/i })[0]!;
    await user.click(firstMiniCard);
    expect(onOpenLightbox).toHaveBeenCalledTimes(1);
  });

  it("closes ModalLightbox when Escape key is pressed", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <ModalLightbox
        item={{
          title: "Sertifikat Uji",
          subtitle: "Meta",
          imageUrl: "/images/certs/cert-meta-frontend.svg",
        }}
        onClose={onClose}
      />
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
