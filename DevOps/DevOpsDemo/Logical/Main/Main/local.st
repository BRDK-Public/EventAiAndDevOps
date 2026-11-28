
PROGRAM _INIT
	
	em.Setup.Name := 'Main';
	gIsSimulation := DiagCpuIsARsim();
	
END_PROGRAM

PROGRAM _CYCLIC
	
	IF hmi.resetCounter THEN
		hmi.resetCounter := FALSE;
		IF em.StateCurrent = STATE_STOPPED THEN
			gConveyorInterface.cmd.resetCounter := TRUE;
		END_IF
	END_IF
	
	CASE em.ModeID OF
		MODE_PRODUCTION: producing;
		ELSE em.Command.StateComplete := TRUE;
	END_CASE
	
	alarm;
	modules;
	simulation;
	
END_PROGRAM

PROGRAM _EXIT
	httpStateService.enable := FALSE;
	httpStateService();
	 
END_PROGRAM