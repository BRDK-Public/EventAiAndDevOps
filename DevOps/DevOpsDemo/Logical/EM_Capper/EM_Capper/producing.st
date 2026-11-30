ACTION producing:
	
	
	CASE em.StateCurrent OF 	
		
		STATE_STOPPED:
			em.StateInfo := 'in state stopped';
			em.Command.StateComplete := TRUE;
		
		STATE_RESETTING:			
			
			CASE em.SubState OF
				
				0:
					em.StateInfo := 'Wait for Power on';
					
					Axis.Power := TRUE;
				
					IF Axis.PowerOn THEN
						em.SubState := 10;
					END_IF
				
				10:
					em.StateInfo := 'Wait for homing';
					
					Axis.Home := TRUE;
				
					IF Axis.IsHomed THEN
						Axis.Home := FALSE;
						em.SubState := 20;
					END_IF
				
				20:
					em.Command.StateComplete := TRUE;
				
			END_CASE
			
			gCapperInterface.status.ready := FALSE;
			em.Command.StateComplete := TRUE;
			
		STATE_IDLE:
			em.StateInfo := 'in state idle';
			em.Command.Start := TRUE;		
			em.Command.StateComplete := TRUE;
			
		STATE_STARTING:
			em.StateInfo := 'in state starting';	
			em.Command.StateComplete := TRUE;
			
		STATE_EXECUTE:
			
			CASE em.SubState OF
				
				0:
					em.StateInfo := 'Ready. Waiting for command';
					
					IF gCapperInterface.cmd.startStation THEN
						em.SubState := 10;
					END_IF
					gCapperInterface.status.ready := em.SubState=0;
				
				10:
					em.StateInfo := 'Wait for capping (move 360.0 degrees)';
					
					Axis.MoveAdditive := TRUE;
					Parameters.Distance := 360.0;
					Parameters.Velocity := 1200;
					
					IF Axis.MoveDone THEN
						Axis.MoveAdditive := FALSE;
						gCapperInterface.status.stationDone := TRUE;
						em.SubState := 20;
					END_IF
					
				20:
					em.StateInfo := 'Wait for command to be false';
					
					IF NOT gCapperInterface.cmd.startStation THEN
						gCapperInterface.status.stationDone := FALSE;
						em.SubState := 0;
					END_IF
						
				
			END_CASE
			
			em.Command.StateComplete := TRUE;
		
		STATE_STOPPING,STATE_ABORTING:
			em.StateInfo := 'in state aborting/stopping';
			Axis.Power := FALSE;
			Axis.Home := FALSE;
			em.Command.StateComplete := TRUE;
			
		STATE_ABORTED:
			em.StateInfo := 'in state aborted';
			em.Command.StateComplete := TRUE;
		
		STATE_CLEARING:
			em.StateInfo := 'in state clearing';
			em.Command.StateComplete := TRUE;
		
		ELSE
			em.Command.StateComplete := TRUE;
		
	END_CASE
 
END_ACTION