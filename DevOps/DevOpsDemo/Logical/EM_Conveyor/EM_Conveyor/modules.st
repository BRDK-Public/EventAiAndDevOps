
ACTION modules: 
	// Put all control modules here

	IF gConveyorInterface.cmd.resetCounter THEN
		productionCycleCount := 0;
		gConveyorInterface.cmd.resetCounter := FALSE;
	END_IF

	Axis.Enable := TRUE;
	Axis.MpLink := ADR(gAxis_Conveyor);
	Axis.Parameters := ADR(Parameters);
	Axis();
	
	em();
	
END_ACTION
