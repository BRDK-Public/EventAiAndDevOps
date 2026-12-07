
TYPE
	hmi_typ : 	STRUCT (* HMI interface of the equipment module *)
		packmlState : STRING[40]; (* Current PackML state name shown in the HMI *)
		packmlStateColor : STRING[20]; (* Style name of the PackML state indicator in the HMI (green, yellow, orange, blue, red, grey) *)
	END_STRUCT;
	hw_typ : 	STRUCT 
		di_bottleReady : BOOL;
	END_STRUCT;
	sim_typ : 	STRUCT 
		produce100Bottles : BOOL;
		produce100BottlesWithAxisFault : BOOL;
		axisFaultInjected : BOOL;
		lastCycleCount : UDINT;
		colorTestEnable : BOOL; (* Test seam: drive hmi.packmlStateColor from colorTestState instead of em.StateCurrent (simulation only) *)
		colorTestState : EMPackMLStateEnum; (* Test seam: PackML state whose indicator colour is shown while colorTestEnable is set *)
	END_STRUCT;
END_TYPE
