// textNode.js

import { useState, useMemo } from 'react';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(
    data?.text || '{{input}}'
  );

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  const variables = useMemo(() => {
    const matches = currText.match(/{{(.*?)}}/g) || [];

    return matches.map((variable) =>
      variable.replace('{{', '').replace('}}', '').trim()
    );
  }, [currText]);

  return (
    <BaseNode
      title="Text"
      inputs={variables.map((variable) => ({
        id: `${id}-${variable}`,
      }))}
      outputs={[
        {
          id: `${id}-output`,
        },
      ]}
    >
      <label>
        Text:
        <input
          type="text"
          value={currText}
          onChange={handleTextChange}
        />
      </label>

      <div style={{ marginTop: '8px', fontSize: '12px' }}>
        Variables: {variables.join(', ')}
      </div>
    </BaseNode>
  );
};

