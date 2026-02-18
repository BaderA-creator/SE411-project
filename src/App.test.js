import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AssetsPage from "./pages/AssetsPage";

test("AssetsPage renders seeded assets", () => {
  render(<AssetsPage />);
  expect(screen.getByRole("heading", { name: /computer assets/i })).toBeInTheDocument();
  expect(screen.getByText(/dell latitude 5420/i)).toBeInTheDocument();
  expect(screen.getByText(/macbook pro 14/i)).toBeInTheDocument();
});

test("Add a new asset and see it in the table", async () => {
  const user = userEvent.setup();
  render(<AssetsPage />);

  await user.type(screen.getByPlaceholderText(/computer name/i), "Acer Swift 3");
  await user.type(screen.getByPlaceholderText(/serial number/i), "AC-777");
  await user.selectOptions(screen.getByRole("combobox"), "Available");
  await user.click(screen.getByRole("button", { name: /^add$/i }));

  expect(screen.getByText("Acer Swift 3")).toBeInTheDocument();
  expect(screen.getByText("AC-777")).toBeInTheDocument();
});

test("Delete an asset removes it from the table", async () => {
  const user = userEvent.setup();
  render(<AssetsPage />);

  const row = screen.getByText(/dell latitude 5420/i).closest("tr");
  const deleteBtn = within(row).getByRole("button", { name: /delete/i });
  await user.click(deleteBtn);

  expect(screen.queryByText(/dell latitude 5420/i)).not.toBeInTheDocument();
});

test("Editing an asset updates the table", async () => {
  const user = userEvent.setup();
  render(<AssetsPage />);

  const row = screen.getByText(/macbook pro 14/i).closest("tr");
  await user.click(within(row).getByRole("button", { name: /edit/i }));

  expect(screen.getByRole("heading", { name: /edit asset/i })).toBeInTheDocument();

  const nameInput = screen.getByPlaceholderText(/computer name/i);
  await user.clear(nameInput);
  await user.type(nameInput, "MacBook Pro 14 (Updated)");

  await user.click(screen.getByRole("button", { name: /save/i }));

  expect(screen.getByText(/macbook pro 14 \(updated\)/i)).toBeInTheDocument();
});
