import { useState } from "react";
import Header from "./components/Header";
import CoreConcept from "./components/CoreConcept";
import TabButton from "./components/TabButton";
import { CORE_CONCEPTS, EXAMPLES } from "./data";

const TABS = ["components", "jsx", "props", "state"];
function App() {
  const [selectedTab, setSelectedTab] = useState();
  console.log("app excuted");
  function handleSelect(selected) {
    setSelectedTab(selected);
  }
  let tabContent = <p>Please select a tab...</p>;
  if (selectedTab) {
    tabContent = (
      <>
        <h3>{EXAMPLES[selectedTab].title}</h3>
        <p>{EXAMPLES[selectedTab].description}</p>
        <pre>
          <code>{EXAMPLES[selectedTab].code}</code>
        </pre>
      </>
    );
  }
  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>Core Concepts</h2>
          <ul>
            {CORE_CONCEPTS.map((concept) => (
              <CoreConcept {...concept} />
            ))}
          </ul>
        </section>
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            {TABS.map((tab) => (
              <TabButton
                onSelect={() => handleSelect(tab)}
                isSelected={selectedTab == tab}
                key={tab}
              >
                {tab}
              </TabButton>
            ))}
          </menu>
          <div id="tab-content">{tabContent}</div>
        </section>
      </main>
    </div>
  );
}

export default App;
