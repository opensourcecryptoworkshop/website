/**
 * Builds the phase-1 proposal form's questions and settings.
 *
 * Paste this file into the proposal form's ⋮ > Script editor, then run
 * buildProposalForm once. It refuses to run on a form that already has
 * questions, so it can't add duplicates. Edit DESCRIPTION each year; the form
 * title is left as is.
 *
 * Keep the question titles "Presenter name(s)" and "Session title" exactly as
 * written: Code.gs reads those columns by title. See tools/cfp/README.md.
 */

const DESCRIPTION = [
  'Thank you for your interest in leading an in-person session at the OSCW 2027 ' +
    '(https://opensourcecryptowork.shop/2027/) in Seattle, Washington, USA! ' +
    'OSCW 2027 will take place as a RWC 2027 affiliated event ' +
    '(https://rwc.iacr.org/2027/affiliated.php) on 9 April.',
  'The organizers will be in touch in early February 2027. Stipends for speakers are available.',
  'Submissions are due 31 January 2027.',
].join('\n\n');

function buildProposalForm() {
  const form = FormApp.getActiveForm();
  if (form.getItems().length) {
    throw new Error('This form already has questions; delete them first to rebuild.');
  }

  form.setDescription(DESCRIPTION);
  // Produces the "Email Address" column Code.gs uses, without requiring sign-in.
  if (form.setEmailCollectionType) {
    form.setEmailCollectionType(FormApp.EmailCollectionType.RESPONDER_INPUT);
  } else {
    form.setCollectEmail(true);
  }
  form.setAllowResponseEdits(true);

  form.addTextItem()
    .setTitle('Presenter name(s)')
    .setHelpText('Everyone who would present the session.')
    .setRequired(true);
  form.addTextItem()
    .setTitle('Presenter affiliation(s)')
    .setHelpText('Employer, project, or "Independent", for each presenter.');
  form.addTextItem()
    .setTitle('Session title')
    .setHelpText('A working title is fine. You can revise it if your session is accepted.')
    .setRequired(true);

  const type = form.addMultipleChoiceItem()
    .setTitle('Session type')
    .setHelpText('Interactive and workshop-style sessions are especially welcome.')
    .setRequired(true);
  type.setChoices(['Presentation', 'Interactive or hands-on', 'Panel', 'Other']
    .map((c) => type.createChoice(c)));

  const length = form.addCheckboxItem()
    .setTitle('Preferred length')
    .setHelpText('Presentation time. Each session also gets 5 minutes of Q&A and 5 minutes to change ' +
      'speakers. Check every length that would work for your session.')
    .setRequired(true);
  length.setChoices(['20 minutes (30-minute slot)', '35 minutes (45-minute slot)', '50 minutes (60-minute slot)']
    .map((c) => length.createChoice(c)));

  form.addParagraphTextItem()
    .setTitle('Abstract')
    .setHelpText('The description attendees would read in the program. What problem or project ' +
      'is this about, what will you cover, and why does it matter to people who build or use ' +
      'open source cryptography? At most 2,000 characters.')
    .setRequired(true)
    .setValidation(FormApp.createParagraphTextValidation()
      .requireTextLengthLessThanOrEqualTo(2000)
      .setHelpText('Please keep the abstract to 2,000 characters or fewer.')
      .build());
  form.addParagraphTextItem()
    .setTitle('Outline')
    .setHelpText('The major parts of the session with rough timings, for example "Background ' +
      '(5 min), Design of the new API (10 min), Live demo (8 min)". Reviewers use this to judge ' +
      'whether the session fits its length.')
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('Audience and takeaways')
    .setHelpText('Who is this session for, and what should they understand or be able to do ' +
      'afterward? Two or three concrete takeaways are more useful than a long list.')
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('Open source projects')
    .setHelpText('The projects your session is about, with links, and your role in each (for ' +
      'example maintainer, contributor, user, or auditor).')
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('Prior presentations')
    .setHelpText("Links to earlier talks or posts on this material, if any, and what's new this " +
      'time. Updated talks are welcome; this helps reviewers.');

  const logistics = form.addCheckboxItem()
    .setTitle('Logistics')
    .setHelpText("Let us know early so we can plan. We'll follow up on details if your session is accepted.");
  logistics.setChoices(["I'd need a travel stipend to attend", 'Attendees will need laptops', 'Special A/V needs']
    .map((c) => logistics.createChoice(c)))
    .showOtherOption(true);

  form.addParagraphTextItem()
    .setTitle('Notes for reviewers')
    .setHelpText('Anything else reviewers should know. This is not published.');
}
