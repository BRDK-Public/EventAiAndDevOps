
TYPE
	hmi_typ : 	STRUCT (* HMI interface of the equipment module *)
		packmlState : STRING[40]; (* Current PackML state name shown in the HMI *)
	END_STRUCT;
	hw_typ : 	STRUCT 
		do_fillBottle : BOOL;
	END_STRUCT;
END_TYPE
