import type { IsoDate } from "./dates";

export type NumberField =
	| "signWeeks"
	| "startWeeks"
	| "marginWeeks"
	| "winOneIn"
	| "proposalsOpen"
	| "convOneIn"
	| "convOpen"
	| "dailyRate";

export type DateField = "missionEnd" | "renewalDate";

export type FieldName = NumberField | DateField | "endUnknown";

/** Values as typed by the user or read from a shared link, before validation. */
export type RawInput = Partial<Record<NumberField | DateField, string>> & {
	endUnknown?: boolean;
};

/** The end date is either a known mission end or, for a renewable mission, the next renewal point. */
export type MissionEnd =
	| { endUnknown: false; missionEnd: IsoDate }
	| { endUnknown: true; renewalDate: IsoDate };

export type Input = MissionEnd & {
	signWeeks: number;
	startWeeks: number;
	marginWeeks: number;
	winOneIn: number;
	proposalsOpen: number;
	convOneIn: number;
	convOpen: number;
	dailyRate: number | undefined;
};

type PlanBase = {
	today: IsoDate;
	/** `missionEnd`, or `renewalDate` for a renewable mission. */
	endDate: IsoDate;
	/** Last day to open new conversations and still sign in time. */
	latestOpen: IsoDate;
	restartDate: IsoDate;
	/** Monday of the restart week, never before today. */
	restartShown: IsoDate;
	signatureBy: IsoDate;
	proposalsNeeded: number;
	/** Probability of signing at least one of `proposalsNeeded` proposals, from 0 to 1. */
	pAtLeastOne: number;
	proposalsFor80: number;
	convToOpen: number;
	windowWeeks: number;
	weeklyPace: number;
};

/** Euro amounts are `undefined` when no daily rate was given. */
export type Plan = PlanBase &
	(
		| { state: "early" | "now"; costIfWait: number | undefined }
		| {
				state: "late";
				delayDays: number;
				gapDays: number;
				/** Probable first billed day if the restart happens today. */
				firstMissionBy: IsoDate;
				costGap: number | undefined;
		  }
		| { state: "gap"; firstMissionBy: IsoDate }
	);

/** Detail of the `plan:computed` event the form dispatches on `document`. */
export type PlanComputedDetail = { input: Input; plan: Plan };

declare global {
	interface DocumentEventMap {
		"plan:computed": CustomEvent<PlanComputedDetail>;
	}
}

export type ValidationErrors = Partial<Record<FieldName, string>>;

export type ValidationResult =
	{ ok: true; input: Input } | { ok: false; errors: ValidationErrors };
