
TYPE
	hmi_typ : 	STRUCT (* HMI interface of the equipment module *)
		packmlState : STRING[40]; (* Current PackML state name shown in the HMI *)
	END_STRUCT;
	hw_typ : 	STRUCT 
		di_bottleReady : BOOL;
	END_STRUCT;
	sim_typ : 	STRUCT 
		produce100Bottles : BOOL;
		produce100BottlesWithAxisFault : BOOL;
		axisFaultInjected : BOOL;
		lastCycleCount : UDINT;
	END_STRUCT;
END_TYPE
