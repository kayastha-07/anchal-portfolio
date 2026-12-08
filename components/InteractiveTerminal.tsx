import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { CornerDownLeft, Terminal } from 'lucide-react';
import TerrainPlot from './TerrainPlot';

// Text-mode rendering for browsers where a canvas context is unavailable.
const terrain = `                                *xXX
                              =*X#%@@@#
                             =*xX%@@@@@@
                            -=*X#@@@@@@@@#
                           :=*x#%%@@@@@@@%#        ++*
                          :-=*X#%@@@@@@@@##x*+===+*xxX###
                         .:=+*X##@@@@@@@%#X*+===+**XX#%%%%#
                        .:-=+xx#%%@@@@@%#Xx*++=++*xX##%%@@%#
                       .::==*xX##%%%%%%##Xx*+++++*xXX#%%%@@%#X
                      ..:-=++*xX##%%%%##Xx*+++++**xXX##%%%%%%#X+
                     ..::-=+**xXX#####XXxx*+++++**xXX###%%%%##Xx*==-
                  :...::-==++**xXXXXXXxx**++++++***xXXXX####XXXx*+===--::::
               :.....:::-===+**xxxxxxxx**++===+++**xxxxXXXXXXxx**+====--:::::
            ::......:::-====+++********++=======+++****xxx****+++====---:::
         :::::.....::::--=====+++++++++===========++++++++++++======---
      ::::::::::::::::---========+=================================
   :::::::::::::::::::----===============-----============------
  :::::::::::::::::::::---------=------------------------::--
          :::::::::::::::-----------:::::::::::::::::::::::
                       :::::::::::::::::::::::::::::::::
                             ::::::::::::::::::::::::
                                     :::::::::::::`;

const commands = {
  whoami: 'Anchal Kumar Shrivastav\nB.Tech CSE (Hons.) · AI & ML\nSDGI Global University',
  'cat skills.json': '{\n  "web": ["React", "TypeScript", "FastAPI"],\n  "ml": ["Python", "NumPy", "OpenCV", "TensorFlow"]\n}',
  'ls projects/': 'ContextWeave\nAI Sign Language Translation\nPortfolio Website\nWeather Intelligence Dashboard\nE-commerce System Clone',
  help: 'whoami           Developer profile\ncat skills.json  Technology stack\nls projects/     Project directory\nclear            Clear output',
};

const presets = ['whoami', 'cat skills.json', 'ls projects/'] as const;

const InteractiveTerminal = () => {
  const [draft, setDraft] = useState('');
  const [lastCommand, setLastCommand] = useState('whoami');
  const [output, setOutput] = useState(commands.whoami);
  const logRef = useRef<HTMLDivElement>(null);

  const run = (text: string) => {
    const command = text.trim().replace(/\s+/g, ' ');
    if (!command) return;
    const normalized = command.toLowerCase();
    const key = normalized === 'ls projects' ? 'ls projects/' : normalized;
    const response = Object.prototype.hasOwnProperty.call(commands, key)
      ? commands[key as keyof typeof commands]
      : 'Unknown command. Type help to list commands.';
    setLastCommand(command);
    setOutput(key === 'clear' ? '' : response);
    setDraft('');
    if (logRef.current) logRef.current.scrollTop = 0;
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    run(draft);
  };

  const recall = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setDraft(lastCommand);
    }
  };

  return (
    <div className="dev-console" role="region" aria-label="Interactive portfolio terminal">
      <div className="dev-console__bar">
        <span><Terminal size={15} aria-hidden="true" /> anchal@dev <b>~/portfolio</b></span>
        <button className="dev-console__help" type="button" onClick={() => run('help')} aria-label="Help with terminal commands">help</button>
      </div>
      <div className="dev-console__plot">
        <TerrainPlot><span>{terrain}</span></TerrainPlot>
      </div>
      <div ref={logRef} className="dev-console__history" role="log" aria-live="polite" tabIndex={0} aria-label="Command output">
        {output && (
          <div key={lastCommand}>
            <p><span>$</span> {lastCommand}</p>
            <pre>{output}</pre>
          </div>
        )}
      </div>
      <form className="dev-console__form" onSubmit={submit}>
        <label htmlFor="portfolio-command"><span aria-hidden="true">$</span><span className="sr-only">Portfolio command</span></label>
        <input
          id="portfolio-command" value={draft} autoComplete="off"
          spellCheck={false} autoCapitalize="none" maxLength={100}
          placeholder="Enter a command…" onChange={event => setDraft(event.target.value)} onKeyDown={recall}
        />
        <button type="submit" aria-label="Run command"><CornerDownLeft size={15} aria-hidden="true" /></button>
      </form>
      <div className="dev-console__presets" role="group" aria-label="Run a terminal command">
        {presets.map(command => (
          <button type="button" key={command} aria-pressed={lastCommand === command} onClick={() => run(command)}>
            {command}
          </button>
        ))}
      </div>
    </div>
  );
};

export default InteractiveTerminal;
