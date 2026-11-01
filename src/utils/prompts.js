const PROMPTS = [
  'Look your baby in the eyes and wait — see if they start something',
  'Narrate what\'s around you out loud, like you\'re a tour guide just for your baby',
  'Make the slowest, silliest face you can. Does your baby track it?',
  'Hold out your hand near your baby\'s — do they grab it?',
  'Tell your baby one thing you love about them, out loud',
  'Copy whatever sound your baby just made',
  'Lift your baby up and describe everything they can see from there',
  'Count your baby\'s fingers out loud. Then their toes',
  'Sing 10 seconds of any song. It doesn\'t matter which one',
  'Blow a raspberry and see what happens',
  'Put your phone down and just watch your baby breathe for 60 seconds',
  'Make eye contact and smile really slowly — does your baby smile back?',
  'Tell your baby about your day so far, like they\'re your closest friend',
  'Tap your baby\'s nose gently and say their name. What do they do?',
  'Hold your baby against your chest. Can you feel them breathing?',
  'Name three things you can see in the room, for your baby',
  'Try to figure out what your baby\'s looking at right now',
  'Whisper your baby\'s name from the side. Do they turn toward you?',
  'Give your baby a big slow squeeze and count to five',
  'Describe your baby\'s face out loud — every single feature',
  'What\'s the funniest thing your baby\'s done this week?',
  'Hold your finger up slowly — do your baby\'s eyes follow it?',
  'What do you think your baby\'s thinking about right now?',
  'Tell your baby where you are and what time of day it is',
  'What\'s your baby\'s favorite thing to look at? Show them',
  'Hum something low and slow. Watch your baby\'s face',
  'Does your baby know your laugh? Let them hear it',
  'Hold your baby\'s hands and sway a little. Even just for 30 seconds',
];

export function getRandomPrompts(count) {
  const shuffled = [...PROMPTS].sort(() => Math.random() - 0.5);
  const result = [];
  for (let i = 0; i < count; i++) {
    result.push(shuffled[i % shuffled.length]);
  }
  return result;
}
