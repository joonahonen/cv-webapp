import Skill from "../single-components/Skill";

// SkillList component used for gathering individual Skills
function SkillList() {
  return (
    <>
      <div>
        <Skill title="Learning" level="Master" />
        <Skill title="Sales" level="Expert" />
        <Skill title="Java" level="Expert" />
        <Skill title="Python" level="Expert" />
        <Skill title="AI and Codex" level="Advanced" />
        <Skill title="Linux" level="Advanced" />
        <Skill title="React" level="Advanced" />
      </div>
    </>
  );
}

export default SkillList;
