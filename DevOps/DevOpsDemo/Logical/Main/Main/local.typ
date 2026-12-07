
TYPE
	hmi_typ : 	STRUCT 
		startMachine : BOOL;
		stopMachine : BOOL;
		abortMachine : BOOL;
		clearMachine : BOOL;
		packmlState : STRING[40];
		packmlStateColor : STRING[20]; (* Style name of the PackML state indicator in the HMI (green, yellow, orange, blue, red, grey) *)
	END_STRUCT;
	hw_typ : 	STRUCT 
		di_EstopOK : BOOL := TRUE;
	END_STRUCT;
END_TYPE
