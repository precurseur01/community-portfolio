export const trainingProfiles = ['reconversion', 'freelance', 'activite'] as const;
export type TrainingProfile = (typeof trainingProfiles)[number];

const sessionStartsAt = new Date('2027-01-13T07:00:00Z');

export function upcomingTrainingDate(language: string, now = Date.now()) {
    if (now >= sessionStartsAt.getTime()) return null;

    return new Intl.DateTimeFormat(language.startsWith('fr') ? 'fr-CM' : 'en-GB', {
        dateStyle: 'long',
        timeZone: 'Africa/Douala',
    }).format(sessionStartsAt);
}

export function trainingOrigin(state: unknown) {
    const origin = state as { source?: unknown; profile?: unknown } | null;
    if (origin?.source !== 'training_home') return { source: 'other' } as const;

    const profile = trainingProfiles.find(value => value === origin.profile);
    return profile ? { source: 'training_home', profile } as const : { source: 'training_home' } as const;
}
