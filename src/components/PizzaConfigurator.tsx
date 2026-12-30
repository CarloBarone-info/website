import { useId, useRef, useState } from "react";
import "../styles/pizzaConfigurator.css";

const TOPPINGS = [
  { id: "mozzarella", name: "Mozzarella" },
  { id: "basil", name: "Basil" },
  { id: "pepperoni", name: "Pepperoni" },
  { id: "olives", name: "Olives" },
  { id: "mushrooms", name: "Mushrooms" },
  { id: "spinach", name: "Spinach" },
  { id: "garlic", name: "Garlic" },
  { id: "ricotta", name: "Ricotta" },
  { id: "chicken", name: "Chicken" },
  { id: "red-onion", name: "Red onion" },
] as const;

type ToppingId = (typeof TOPPINGS)[number]["id"];
type BaseId = "tomato" | "white" | "bbq";
type Mode = "all" | "adaptive" | "guided";
type Step = 1 | 2 | 3;

type PizzaBase = {
  id: BaseId;
  name: string;
  description: string;
  toppings: readonly ToppingId[];
};

const BASES: readonly PizzaBase[] = [
  {
    id: "tomato",
    name: "Tomato",
    description: "Tomato and herbs",
    toppings: ["mozzarella", "basil", "pepperoni", "olives", "mushrooms"],
  },
  {
    id: "white",
    name: "White",
    description: "Creamy garlic sauce",
    toppings: ["mozzarella", "mushrooms", "spinach", "garlic", "ricotta"],
  },
  {
    id: "bbq",
    name: "BBQ",
    description: "Smoky barbecue sauce",
    toppings: ["mozzarella", "chicken", "red-onion", "pepperoni", "mushrooms"],
  },
];

const MODES: readonly { id: Mode; name: string; description: string; rationale: string }[] = [
  {
    id: "all",
    name: "All choices",
    description: "Every topping remains visible.",
    rationale: "Maximum overview, but incompatible choices still compete for attention.",
  },
  {
    id: "adaptive",
    name: "Progressive disclosure",
    description: "Only compatible toppings appear.",
    rationale: "Conditional visibility reduces irrelevant information while keeping the workflow on one page.",
  },
  {
    id: "guided",
    name: "Guided steps",
    description: "Decisions are made one stage at a time.",
    rationale: "Separating decisions may reduce cognitive load, but introduces extra navigation.",
  },
];

export function PizzaConfigurator() {
  const instanceId = useId();
  const [mode, setMode] = useState<Mode>("all");
  const [baseId, setBaseId] = useState<BaseId | null>(null);
  const [toppings, setToppings] = useState<ToppingId[]>([]);
  const [step, setStep] = useState<Step>(1);
  const [review, setReview] = useState(false);
  const stepHeading = useRef<HTMLHeadingElement>(null);

  const base = BASES.find((item) => item.id === baseId);
  const activeMode = MODES.find((item) => item.id === mode) ?? MODES[0];
  const visibleToppings = mode === "all" ? TOPPINGS : TOPPINGS.filter((item) => base?.toppings.includes(item.id));
  const isGuided = mode === "guided";
  const isReview = isGuided ? step === 3 : review;
  const showBase = !isReview && (!isGuided || step === 1);
  const showToppings = !isReview && (isGuided ? step === 2 : mode === "all" || Boolean(base));

  function reset(newMode: Mode = mode) {
    setMode(newMode);
    setBaseId(null);
    setToppings([]);
    setStep(1);
    setReview(false);
  }

  function selectBase(next: PizzaBase) {
    setBaseId(next.id);
    setToppings((previous) => previous.filter((id) => next.toppings.includes(id)));
  }

  function toggleTopping(id: ToppingId, checked: boolean) {
    if (!base?.toppings.includes(id)) return;
    setToppings((previous) =>
      checked ? (previous.includes(id) ? previous : [...previous, id]) : previous.filter((item) => item !== id),
    );
  }

  function navigate(next: Step) {
    setStep(next);
    // Focus the persistent step heading after the user initiates navigation.
    stepHeading.current?.focus();
  }

  function showReview() {
    if (!base) return;
    if (isGuided) navigate(3);
    else {
      setReview(true);
      stepHeading.current?.focus();
    }
  }

  function goBack() {
    if (isGuided) navigate(step === 3 ? 2 : 1);
    else {
      setReview(false);
      stepHeading.current?.focus();
    }
  }

  const currentTitle = isReview ? "Review your pizza" : !isGuided ? "Configure your pizza" : step === 2 ? "Choose your toppings" : "Choose your pizza base";

  return (
    <div className="pizzaConfigurator" role="group" aria-label="Interactive pizza configuration experiment">
      <fieldset className="pizzaFieldset">
        <legend>Compare interaction models</legend>
        <div className="pizzaModes">
          {MODES.map((item) => (
            <label className="pizzaChoice pizzaMode" key={item.id}>
              <input
                type="radio"
                name={`${instanceId}-mode`}
                checked={mode === item.id}
                onChange={() => reset(item.id)}
              />
              <span>
                <strong>{item.name}</strong>
                <small>{item.description}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <p className="pizzaModeHint">Switching models starts a new configuration. {activeMode.rationale}</p>

      <div className="pizzaPanel">
        {isGuided && (
          <ol className="pizzaProgress" aria-label="Configuration steps">
            {["Base", "Toppings", "Review"].map((item, index) => (
              <li key={item} aria-current={index + 1 === step ? "step" : undefined} data-completed={index + 1 < step}>
                <span aria-hidden="true">{index + 1}</span> {item}
              </li>
            ))}
          </ol>
        )}
        <h3 ref={stepHeading} tabIndex={-1} className="pizzaStepTitle">{currentTitle}</h3>
        {showBase && (
          <fieldset className="pizzaFieldset">
            <legend className="pizzaVisuallyHidden">Pizza base</legend>
            <div className="pizzaBases">
              {BASES.map((item) => (
                <label className="pizzaChoice" key={item.id}>
                  <input
                    type="radio"
                    name={`${instanceId}-base`}
                    checked={baseId === item.id}
                    onChange={() => selectBase(item)}
                  />
                  <span><strong>{item.name}</strong><small>{item.description}</small></span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
        {showToppings && (
          <fieldset className="pizzaFieldset pizzaToppings">
            <legend>Available toppings</legend>
            {!base && <p className="pizzaHelp">Select a base to find out which toppings are compatible.</p>}
            {base && <p className="pizzaHelp">{base.toppings.length} compatible toppings for the {base.name.toLowerCase()} base.</p>}
            <div className="pizzaToppingGrid">
              {visibleToppings.map((item) => {
                const compatible = Boolean(base?.toppings.includes(item.id));
                return (
                  <label className="pizzaChoice pizzaTopping" key={item.id} data-unavailable={!compatible}>
                    <input
                      type="checkbox"
                      checked={toppings.includes(item.id)}
                      disabled={!compatible}
                      onChange={(event) => toggleTopping(item.id, event.target.checked)}
                    />
                    <span>
                      <strong>{item.name}</strong>
                      {base && !compatible && <small>Unavailable for this base</small>}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}
        {isReview && (
          <div className="pizzaReview">
            <p><strong>Base:</strong> {base?.name}</p>
            <h4>Toppings</h4>
            {toppings.length > 0 ? (
              <ul>
                {TOPPINGS.filter((item) => toppings.includes(item.id)).map((item) => <li key={item.id}>{item.name}</li>)}
              </ul>
            ) : <p>No additional toppings selected.</p>}
            <p className="pizzaHelp">This is a fictional configuration, not an order.</p>
          </div>
        )}
        <div className="pizzaPanelFooter">
          <p className="pizzaStatus" role="status">
            {base ? `${base.name} base · ${toppings.length} topping${toppings.length === 1 ? "" : "s"} selected` : "No base selected"}
          </p>
          <div className="pizzaActions">
            {isReview ? (
              <>
                <button type="button" className="pizzaButton pizzaSecondary" onClick={goBack}>Edit selection</button>
                <button type="button" className="pizzaButton" onClick={() => { reset(); stepHeading.current?.focus(); }}>Start over</button>
              </>
            ) : isGuided && step === 1 ? (
              <button type="button" className="pizzaButton" disabled={!base} onClick={() => navigate(2)}>Continue to toppings</button>
            ) : (
              <>
                {isGuided && <button type="button" className="pizzaButton pizzaSecondary" onClick={goBack}>Back to base</button>}
                {!isGuided && <button type="button" className="pizzaButton pizzaSecondary" onClick={() => reset()}>Reset</button>}
                <button type="button" className="pizzaButton" disabled={!base} onClick={showReview}>Review selection</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PizzaInteractionCaseStudy() {
  return (
    <section className="neoviciSection pizzaCaseStudy" aria-labelledby="pizza-case-title">
      <p className="neoviciSectionLabel">Interaction design case study</p>
      <h2 id="pizza-case-title">The Pizza Problem: designing for complexity.</h2>
      <div className="neoviciProse">
        <p>
          On a feature I designed and implemented at Neovici, I explored two ways of presenting interdependent choices to improve data visualization and workflow efficiency. I worked within the product&apos;s existing visual identity, interaction patterns, shared components and technical constraints.
        </p>
        <p>
          The first approach presented all information from the beginning. The second revealed only choices relevant to a user&apos;s earlier selections. We selected the second approach to reduce information overload and tested the interface with users in beta.
        </p>
      </div>

      <aside className="pizzaConfidentiality" aria-label="Confidentiality note">
        <strong>Independent demonstration</strong>
        <p>
          The pizza configurator below is an original, fictional analogy illustrating general interaction design principles from my professional experience. It does not reproduce Neovici&apos;s feature, data, screens, code or internal business rules. The original implementation is not shown due to confidentiality obligations.
        </p>
      </aside>

      <h3 className="pizzaDemoHeading">Try the three approaches</h3>
      <p className="pizzaDemoIntro">
        Choose a pizza base, select compatible toppings and review your selection. All three models use the same fictional rules.
      </p>
      <PizzaConfigurator />

      <div className="pizzaReflection">
        <section>
          <h3>What I learned from beta testing</h3>
          <p>
            User feedback showed that information overload was still a concern in the professional workflow. Progressive disclosure helped narrow the available choices, but not every decision necessarily belonged on the same screen.
          </p>
          <p>
            I left the company before further iterations. I cannot confirm the final design, release or outcomes.
          </p>
        </section>
        <section>
          <h3>What I would try next</h3>
          <p>
            My proposed iteration separates the workflow into smaller, logically sequenced decisions, with a review and a way to revisit earlier choices. The guided model above is this hypothesis, not a feature I shipped at Neovici.
          </p>
          <p>
            To evaluate it, I would compare task completion, errors, time on task and perceived cognitive load against the other approaches. A shorter screen does not automatically mean a faster or better workflow — particularly for experienced users.
          </p>
        </section>
      </div>
    </section>
  );
}
