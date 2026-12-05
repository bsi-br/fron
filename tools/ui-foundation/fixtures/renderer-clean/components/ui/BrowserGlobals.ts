// window.bsibot belongs in the application adapter.
export const documentation = "window.bsibot";
export const viewport = () => window.innerWidth;
export const platformAction = (props: { bsibot: () => void }) => props.bsibot();
