
TYPE
	hmi_typ : 	STRUCT 
		startMachine : BOOL;
		stopMachine : BOOL;
		resetCounter : BOOL;
		abortMachine : BOOL;
		clearMachine : BOOL;
		packmlState : STRING[40];
	END_STRUCT;
	hw_typ : 	STRUCT 
		di_EstopOK : BOOL := TRUE;
	END_STRUCT;
END_TYPE
