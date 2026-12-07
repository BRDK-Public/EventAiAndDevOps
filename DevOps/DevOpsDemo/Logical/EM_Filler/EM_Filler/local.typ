
TYPE
	hmi_typ : 	STRUCT (* HMI interface of the equipment module *)
		packmlState : STRING[40]; (* Current PackML state name shown in the HMI *)
		packmlStateColor : STRING[20]; (* Style name of the PackML state indicator in the HMI (green, yellow, orange, blue, red, grey) *)
	END_STRUCT;
	hw_typ : 	STRUCT 
		do_fillBottle : BOOL;
	END_STRUCT;
END_TYPE
