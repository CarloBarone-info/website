import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { PizzaConfigurator } from "../src/components/PizzaConfigurator";

afterEach(cleanup);

describe("PizzaConfigurator", () => {
  it("shows all options and removes incompatible selections when changing bases", () => {
    render(<PizzaConfigurator />);
    expect(screen.getAllByRole("checkbox")).toHaveLength(10);
    expect(screen.getAllByRole("checkbox").every((choice) => (choice as HTMLInputElement).disabled)).toBe(true);
    expect(screen.getByRole("button", { name: "Review selection" })).toBeDisabled();

    fireEvent.click(screen.getByRole("radio", { name: /Tomato/ }));
    expect(screen.getByRole("checkbox", { name: /Basil/ })).toBeEnabled();
    expect(screen.getByRole("checkbox", { name: /Spinach/ })).toBeDisabled();
    fireEvent.click(screen.getByRole("checkbox", { name: /Basil/ }));
    expect(screen.getByRole("status")).toHaveTextContent("1 topping selected");
    fireEvent.click(screen.getByRole("radio", { name: /White/ }));
    expect(screen.getByRole("checkbox", { name: /Basil/ })).not.toBeChecked();
    expect(screen.getByRole("checkbox", { name: /Basil/ })).toBeDisabled();
    expect(screen.getByRole("status")).toHaveTextContent("0 toppings selected");

    fireEvent.click(screen.getByRole("checkbox", { name: /Spinach/ }));
    fireEvent.click(screen.getByRole("button", { name: "Review selection" }));
    const summary = screen.getByRole("list");
    expect(within(summary).getByText("Spinach")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Edit selection" }));
    expect(screen.getByRole("checkbox", { name: /Spinach/ })).toBeChecked();
  });

  it("progressively reveals compatible choices and resets when the model changes", () => {
    render(<PizzaConfigurator />);
    fireEvent.click(screen.getByRole("radio", { name: /Progressive disclosure/ }));
    expect(screen.queryAllByRole("checkbox")).toHaveLength(0);
    fireEvent.click(screen.getByRole("radio", { name: /BBQ/ }));
    expect(screen.getAllByRole("checkbox")).toHaveLength(5);
    expect(screen.getByRole("checkbox", { name: /Chicken/ })).toBeEnabled();
    expect(screen.queryByRole("checkbox", { name: /Ricotta/ })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: /Chicken/ }));
    fireEvent.click(screen.getByRole("radio", { name: /All choices/ }));
    expect(screen.getByRole("status")).toHaveTextContent("No base selected");
    expect(screen.getByRole("checkbox", { name: /Chicken/ })).not.toBeChecked();
  });

  it("guides the user through stages, preserves compatible selections and supports restarting", () => {
    render(<PizzaConfigurator />);
    fireEvent.click(screen.getByRole("radio", { name: /Guided steps/ }));
    expect(screen.queryAllByRole("checkbox")).toHaveLength(0);
    fireEvent.click(screen.getByRole("radio", { name: /Tomato/ }));
    fireEvent.click(screen.getByRole("button", { name: "Continue to toppings" }));
    expect(screen.queryByRole("radio", { name: /Tomato/ })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Choose your toppings" })).toHaveFocus();
    fireEvent.click(screen.getByRole("checkbox", { name: /Basil/ }));
    fireEvent.click(screen.getByRole("checkbox", { name: /Mozzarella/ }));
    fireEvent.click(screen.getByRole("button", { name: "Review selection" }));
    expect(screen.getByRole("heading", { name: "Review your pizza" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Edit selection" }));
    expect(screen.getByRole("checkbox", { name: /Basil/ })).toBeChecked();
    fireEvent.click(screen.getByRole("button", { name: "Back to base" }));
    fireEvent.click(screen.getByRole("radio", { name: /White/ }));
    fireEvent.click(screen.getByRole("button", { name: "Continue to toppings" }));
    expect(screen.getByRole("checkbox", { name: /Mozzarella/ })).toBeChecked();
    expect(screen.queryByRole("checkbox", { name: /Basil/ })).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("1 topping selected");
    fireEvent.click(screen.getByRole("button", { name: "Review selection" }));
    fireEvent.click(screen.getByRole("button", { name: "Start over" }));
    expect(screen.getByRole("radio", { name: /Guided steps/ })).toBeChecked();
    expect(screen.getByRole("status")).toHaveTextContent("No base selected");
    expect(screen.getByRole("button", { name: "Continue to toppings" })).toBeDisabled();
  });
});
